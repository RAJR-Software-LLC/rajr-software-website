"use server";

import { initializeApp, getApps } from "firebase/app";
import { getFirestore, doc, getDoc, setDoc } from "firebase/firestore";
import { Resend } from "resend";
import { ContactFormSchema, type ContactFormData } from "@/lib/validation";
import { createLogger } from "@/lib/logger";
import { firebaseConfig } from "@/lib/firebase-config";

// Initialize Firebase (check if already initialized to avoid re-initialization)
const app =
  getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
const db = getFirestore(app);

const logger = createLogger();

const resend = new Resend(process.env.RESEND_API_KEY);

// Sanitization functions
function sanitizeHtml(text: string): string {
  return text.replace(/[<>"'&]/g, (match) => {
    const entities: { [key: string]: string } = {
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#x27;",
      "&": "&amp;",
    };
    return entities[match] || match;
  });
}

function detectSpam(data: ContactFormData): {
  isSpam: boolean;
  reason?: string;
} {
  const spamKeywords = [
    "viagra",
    "casino",
    "lottery",
    "winner",
    "congratulations",
    "click here",
    "free money",
    "make money fast",
  ];
  const suspiciousPatterns = [
    /http[s]?:\/\/[^\s]+/gi, // URLs
    /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g, // Multiple emails
    /\b\d{4}[\s-]?\d{4}[\s-]?\d{4}[\s-]?\d{4}\b/g, // Credit card patterns
  ];

  const fullText = `${data.name} ${data.company} ${data.message}`.toLowerCase();

  // Check for spam keywords
  for (const keyword of spamKeywords) {
    if (fullText.includes(keyword.toLowerCase())) {
      return { isSpam: true, reason: "Contains spam keywords" };
    }
  }

  // Check for suspicious patterns
  const urlMatches = (data.message.match(suspiciousPatterns[0]) || []).length;
  if (urlMatches > 2) {
    return { isSpam: true, reason: "Too many URLs" };
  }

  // Check for excessive repeated characters
  if (/([a-zA-Z])\1{10,}/.test(fullText)) {
    return { isSpam: true, reason: "Excessive repeated characters" };
  }

  return { isSpam: false };
}

async function checkRateLimit(
  clientEmail: string,
): Promise<{ allowed: boolean; resetTime?: number }> {
  const windowMs = 15 * 60 * 1000; // 15 minutes
  const maxSubmissions = 3;
  const now = Date.now();

  try {
    const rateLimitRef = doc(db, "rateLimit", clientEmail);
    const rateLimitDoc = await getDoc(rateLimitRef);

    if (!rateLimitDoc.exists()) {
      // First submission, create new entry with TTL
      await setDoc(rateLimitRef, {
        count: 1,
        firstSubmission: now,
        lastSubmission: now,
        expiresAt: new Date(now + windowMs),
      });
      return { allowed: true };
    }

    const data = rateLimitDoc.data();
    const firstSubmission = data.firstSubmission;

    // Check if window has expired
    if (now - firstSubmission > windowMs) {
      // Reset the entry
      await setDoc(rateLimitRef, {
        count: 1,
        firstSubmission: now,
        lastSubmission: now,
        expiresAt: new Date(now + windowMs),
      });
      return { allowed: true };
    }

    // Check if limit exceeded
    if (data.count >= maxSubmissions) {
      const resetTime = firstSubmission + windowMs;
      return { allowed: false, resetTime };
    }

    // Increment count
    await setDoc(rateLimitRef, {
      ...data,
      count: data.count + 1,
      lastSubmission: now,
    });

    return { allowed: true };
  } catch (error) {
    logger.error("Rate limit check failed", {
      email: clientEmail,
      error: error instanceof Error ? error.message : "Unknown error",
    });
    // On error, allow submission to not block legitimate users
    return { allowed: true };
  }
}

export async function sendContactEmail(rawData: ContactFormData) {
  const requestId = logger.getRequestId();

  try {
    // Validate required environment variables
    if (!process.env.RESEND_API_KEY) {
      logger.error("RESEND_API_KEY is not configured", { requestId });
      return { success: false, error: "Email service not configured" };
    }

    // Validate and sanitize input data
    const validationResult = ContactFormSchema.safeParse(rawData);
    if (!validationResult.success) {
      logger.warn("Invalid form data", {
        requestId,
        errors: validationResult.error.errors,
      });
      return {
        success: false,
        error: "Invalid form data",
        details:
          validationResult.error.errors[0]?.message || "Validation failed",
      };
    }

    const data = validationResult.data;
    const clientEmail = data.email.toLowerCase();

    logger.info("Contact form submission received", {
      requestId,
      email: clientEmail,
      hasCompany: !!data.company,
    });

    // Check rate limiting
    const rateLimitCheck = await checkRateLimit(clientEmail);
    if (!rateLimitCheck.allowed) {
      const resetTime = rateLimitCheck.resetTime
        ? new Date(rateLimitCheck.resetTime)
        : null;
      logger.warn("Rate limit exceeded", {
        requestId,
        email: clientEmail,
        resetTime: resetTime?.toISOString(),
      });
      return {
        success: false,
        error: "Too many submissions. Please try again later.",
        resetTime: resetTime?.toISOString(),
      };
    }

    // Spam detection
    const spamCheck = detectSpam(data);
    if (spamCheck.isSpam) {
      logger.warn("Spam detected", {
        requestId,
        email: clientEmail,
        reason: spamCheck.reason,
      });
      // Return success to avoid revealing spam detection to malicious users
      return { success: true };
    }

    // Sanitize data for email
    const sanitizedData = {
      name: sanitizeHtml(data.name.trim()),
      email: data.email.trim(),
      company: data.company ? sanitizeHtml(data.company.trim()) : "",
      message: sanitizeHtml(data.message.trim()),
    };

    logger.info("Contact form data validated and sanitized", {
      requestId,
      email: sanitizedData.email,
    });

    // Send email using Resend
    const { data: emailData, error } = await resend.emails.send({
      from: "RAJR Software <contact@rajrsoftware.com>",
      to: ["hello@rajrsoftware.com"],
      replyTo: sanitizedData.email,
      subject: `New Contact Form Submission from ${sanitizedData.name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333; border-bottom: 2px solid #007bff; padding-bottom: 10px;">
            🔒 New Contact Form Submission
          </h2>
          
          <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p style="margin: 10px 0;"><strong>Name:</strong> ${sanitizedData.name}</p>
            <p style="margin: 10px 0;"><strong>Email:</strong> 
              <a href="mailto:${sanitizedData.email}" style="color: #007bff;">${sanitizedData.email}</a>
            </p>
            <p style="margin: 10px 0;"><strong>Company:</strong> ${sanitizedData.company || "Not provided"}</p>
          </div>
          
          <div style="margin: 20px 0;">
            <p style="margin: 10px 0;"><strong>Project Details:</strong></p>
            <div style="background: #ffffff; border: 1px solid #dee2e6; padding: 15px; border-radius: 8px;">
              ${sanitizedData.message.replace(/\n/g, "<br>")}
            </div>
          </div>
          
          <hr style="border: 1px solid #dee2e6; margin: 20px 0;">
          <p style="color: #6c757d; font-size: 14px;">
            <strong>Submitted:</strong> ${new Date().toLocaleString("en-US", {
              timeZone: "America/New_York",
              year: "numeric",
              month: "long",
              day: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            })} EST
          </p>
          <p style="color: #6c757d; font-size: 12px;">
            ✅ This email was securely processed and sent from the RAJR Software contact form<br>
            🛡️ All input has been validated and sanitized for security
          </p>
        </div>
      `,
    });

    if (error) {
      logger.error("Email send failed", {
        requestId,
        email: sanitizedData.email,
        error: error.message,
      });
      return { success: false, error: "Failed to send email" };
    }

    logger.info("Contact form email sent successfully", {
      requestId,
      email: sanitizedData.email,
      messageId: emailData?.id,
    });

    return { success: true, messageId: emailData?.id };
  } catch (error) {
    logger.error("Unexpected error in sendContactEmail", {
      requestId,
      error: error instanceof Error ? error.message : "Unknown error",
    });
    return { success: false, error: "Failed to send email" };
  }
}
