import { z } from "zod";

export const ContactFormSchema = z.object({
  name: z
    .string()
    .min(1, "Name is required")
    .max(100, "Name must be less than 100 characters")
    .regex(/^[a-zA-Z\s\-\.\'\']+$/, "Name contains invalid characters"),
  email: z
    .string()
    .min(1, "Email is required")
    .max(255, "Email must be less than 255 characters")
    .email("Invalid email format")
    .toLowerCase(),
  company: z
    .string()
    .max(100, "Company name must be less than 100 characters")
    .regex(
      /^[a-zA-Z0-9\s\-\.\'\&\,]*$/,
      "Company name contains invalid characters"
    )
    .optional()
    .default(""),
  message: z
    .string()
    .min(10, "Message must be at least 10 characters")
    .max(5000, "Message must be less than 5000 characters"),
});

export type ContactFormData = z.infer<typeof ContactFormSchema>;
