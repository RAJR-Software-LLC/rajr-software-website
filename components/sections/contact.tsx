"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Mail,
  Send,
  CheckCircle,
  AlertCircle,
  Shield,
  MapPin,
} from "lucide-react";
import { sendContactEmail } from "@/app/actions/contact";
import { ContactFormSchema, type ContactFormData } from "@/lib/validation";

export function Contact() {
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error" | "rate-limited"
  >("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    watch,
  } = useForm<ContactFormData>({
    resolver: zodResolver(ContactFormSchema),
    mode: "onBlur",
  });

  const messageValue = watch("message") || "";

  const onSubmit = async (data: ContactFormData) => {
    setSubmitStatus("idle");
    setErrorMessage("");

    try {
      const result = await sendContactEmail(data);
      if (result.success) {
        setSubmitStatus("success");
        reset();
      } else {
        if (result.error?.includes("Too many submissions")) {
          setSubmitStatus("rate-limited");
          setErrorMessage(result.error);
        } else {
          setSubmitStatus("error");
          setErrorMessage(
            result.details || result.error || "Failed to send message",
          );
        }
      }
    } catch (error) {
      console.error("Contact form error:", error);
      setSubmitStatus("error");
      setErrorMessage("Network error. Please try again.");
    }
  };

  return (
    <section id="contact" className="py-24 lg:py-32 bg-muted/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2">
          {/* Left side - Info */}
          <div>
            <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
              Get in touch
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
              {"Let's talk about your project"}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Ready to transform your business with technology? We would love to
              hear from you. Reach out and let us discuss how we can help you
              achieve your goals.
            </p>

            <div className="mt-10 space-y-4">
              <Card className="bg-card/50 border-border/50">
                <CardContent className="flex items-center gap-4 p-4">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent">
                    <Mail className="size-5 text-accent-foreground" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Email us at</p>
                    <a
                      href="mailto:hello@rajrsoftware.com"
                      className="font-medium text-foreground hover:text-primary transition-colors"
                    >
                      hello@rajrsoftware.com
                    </a>
                  </div>
                </CardContent>
              </Card>

              {/* <Card className="bg-card/50 border-border/50">
                <CardContent className="flex items-center gap-4 p-4">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent">
                    <Phone className="size-5 text-accent-foreground" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Call us at</p>
                    <a 
                      href="tel:+15551234567" 
                      className="font-medium text-foreground hover:text-primary transition-colors"
                    >
                      +1 (555) 123-4567
                    </a>
                  </div>
                </CardContent>
              </Card> */}

              <Card className="bg-card/50 border-border/50">
                <CardContent className="flex items-center gap-4 p-4">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent">
                    <MapPin className="size-5 text-accent-foreground" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Located in</p>
                    <p className="font-medium text-foreground">United States</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="mt-8 flex items-center gap-2 text-sm text-muted-foreground">
              <Shield className="size-4" />
              <span>Secure & spam-protected</span>
            </div>
          </div>

          {/* Right side - Form */}
          <div>
            <Card className="bg-card border-border">
              <CardContent className="p-6 lg:p-8">
                {submitStatus === "success" && (
                  <div className="mb-6 p-4 bg-accent/50 border border-accent rounded-lg flex items-start gap-3">
                    <CheckCircle className="size-5 text-primary shrink-0 mt-0.5" />
                    <p className="text-foreground">
                      Thank you! Your message has been sent successfully.
                      We&apos;ll be in touch soon.
                    </p>
                  </div>
                )}

                {submitStatus === "rate-limited" && (
                  <div className="mb-6 p-4 bg-secondary/50 border border-secondary rounded-lg flex items-start gap-3">
                    <AlertCircle className="size-5 text-secondary-foreground shrink-0 mt-0.5" />
                    <div>
                      <p className="text-foreground font-medium">
                        Rate limit reached
                      </p>
                      <p className="text-muted-foreground text-sm">
                        {errorMessage}
                      </p>
                    </div>
                  </div>
                )}

                {submitStatus === "error" && (
                  <div className="mb-6 p-4 bg-destructive/10 border border-destructive/30 rounded-lg flex items-start gap-3">
                    <AlertCircle className="size-5 text-destructive shrink-0 mt-0.5" />
                    <div>
                      <p className="text-foreground">
                        Sorry, there was an error sending your message.
                      </p>
                      {errorMessage && (
                        <p className="text-muted-foreground text-sm">
                          {errorMessage}
                        </p>
                      )}
                      <p className="text-muted-foreground text-sm">
                        Please try again or email us directly.
                      </p>
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-foreground">
                        Full Name{" "}
                        <span className="text-accent-foreground">*</span>
                      </Label>
                      <Input
                        id="name"
                        type="text"
                        placeholder="John Doe"
                        disabled={isSubmitting}
                        className={`bg-background/50 border-input placeholder:text-muted-foreground/60 ${errors.name ? "border-accent-foreground focus-visible:ring-accent-foreground" : ""}`}
                        maxLength={100}
                        {...register("name")}
                      />
                      {errors.name && (
                        <p className="text-sm text-accent-foreground">
                          {errors.name.message}
                        </p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-foreground">
                        Email Address{" "}
                        <span className="text-accent-foreground">*</span>
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="john@company.com"
                        disabled={isSubmitting}
                        className={`bg-background/50 border-input placeholder:text-muted-foreground/60 ${errors.email ? "border-accent-foreground focus-visible:ring-accent-foreground" : ""}`}
                        maxLength={255}
                        {...register("email")}
                      />
                      {errors.email && (
                        <p className="text-sm text-accent-foreground">
                          {errors.email.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="company" className="text-foreground">
                      Company/Organization
                    </Label>
                    <Input
                      id="company"
                      type="text"
                      placeholder="Your Company Name"
                      disabled={isSubmitting}
                      className={`bg-background/50 border-input placeholder:text-muted-foreground/60 ${errors.company ? "border-accent-foreground focus-visible:ring-accent-foreground" : ""}`}
                      maxLength={100}
                      {...register("company")}
                    />
                    {errors.company && (
                      <p className="text-sm text-accent-foreground">
                        {errors.company.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-foreground">
                      Project Details{" "}
                      <span className="text-accent-foreground">*</span>
                    </Label>
                    <Textarea
                      id="message"
                      placeholder="Tell us about your project, timeline, and any specific requirements..."
                      className={`min-h-[140px] bg-background/50 border-input placeholder:text-muted-foreground/60 ${errors.message ? "border-accent-foreground focus-visible:ring-accent-foreground" : ""}`}
                      disabled={isSubmitting}
                      maxLength={5000}
                      {...register("message")}
                    />
                    <div className="flex justify-between items-center">
                      {errors.message ? (
                        <p className="text-sm text-accent-foreground">
                          {errors.message.message}
                        </p>
                      ) : (
                        <div />
                      )}
                      <p className="text-xs text-muted-foreground">
                        {messageValue.length}/5000
                      </p>
                    </div>
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full"
                    disabled={isSubmitting || submitStatus === "rate-limited"}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="size-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin mr-2" />
                        Sending Message...
                      </>
                    ) : (
                      <>
                        <Send className="size-5 mr-2" />
                        Send Secure Message
                      </>
                    )}
                  </Button>
                </form>

                <div className="mt-6 pt-6 border-t border-border text-center">
                  <p className="text-sm text-muted-foreground">
                    Or email us directly at{" "}
                    <a
                      href="mailto:hello@rajrsoftware.com"
                      className="text-primary hover:underline font-medium"
                    >
                      hello@rajrsoftware.com
                    </a>
                  </p>
                  <div className="flex items-center justify-center gap-4 mt-3 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Shield className="size-3" />
                      <span>Spam filtered</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <CheckCircle className="size-3" />
                      <span>Input validated</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
