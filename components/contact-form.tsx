"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Mail, Send, CheckCircle, AlertCircle, Shield } from "lucide-react"
import { sendContactEmail } from "@/app/actions/contact"
import { ContactFormSchema, type ContactFormData } from "@/lib/validation"

export function ContactForm() {
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error" | "rate-limited">("idle")
  const [errorMessage, setErrorMessage] = useState<string>("")

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    watch,
  } = useForm<ContactFormData>({
    resolver: zodResolver(ContactFormSchema),
    mode: "onBlur",
  })

  const messageValue = watch("message") || ""

  const onSubmit = async (data: ContactFormData) => {
    setSubmitStatus("idle")
    setErrorMessage("")

    try {
      const result = await sendContactEmail(data)
      if (result.success) {
        setSubmitStatus("success")
        reset()
      } else {
        if (result.error?.includes("Too many submissions")) {
          setSubmitStatus("rate-limited")
          setErrorMessage(result.error)
        } else {
          setSubmitStatus("error")
          setErrorMessage(result.details || result.error || "Failed to send message")
        }
      }
    } catch (error) {
      console.error("Contact form error:", error)
      setSubmitStatus("error")
      setErrorMessage("Network error. Please try again.")
    }
  }

  return (
    <Card className="p-8 max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <Mail className="w-8 h-8 text-primary" />
        </div>
        <h3 className="text-2xl font-bold mb-2">Get In Touch</h3>
        <p className="text-muted-foreground">
          Ready to discuss your project? Send us a message and we&apos;ll get back to you within 24 hours.
        </p>
        <div className="flex items-center justify-center space-x-2 mt-4 text-sm text-muted-foreground">
          <Shield className="w-4 h-4" />
          <span>Secure & spam-protected</span>
        </div>
      </div>

      {submitStatus === "success" && (
        <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center space-x-3">
          <CheckCircle className="w-5 h-5 text-green-600" />
          <p className="text-green-800">Thank you! Your message has been sent successfully. We&apos;ll be in touch soon.</p>
        </div>
      )}

      {submitStatus === "rate-limited" && (
        <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg flex items-center space-x-3">
          <AlertCircle className="w-5 h-5 text-yellow-600" />
          <div>
            <p className="text-yellow-800 font-medium">Rate limit reached</p>
            <p className="text-yellow-700 text-sm">{errorMessage}</p>
          </div>
        </div>
      )}

      {submitStatus === "error" && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center space-x-3">
          <AlertCircle className="w-5 h-5 text-red-600" />
          <div>
            <p className="text-red-800">Sorry, there was an error sending your message.</p>
            {errorMessage && <p className="text-red-700 text-sm">{errorMessage}</p>}
            <p className="text-red-700 text-sm">Please try again or email us directly.</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name *</Label>
            <Input
              id="name"
              type="text"
              placeholder="John Doe"
              disabled={isSubmitting}
              className={errors.name ? "border-red-500" : ""}
              maxLength={100}
              {...register("name")}
            />
            {errors.name && (
              <p className="text-sm text-red-600">{errors.name.message}</p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email Address *</Label>
            <Input
              id="email"
              type="email"
              placeholder="john@company.com"
              disabled={isSubmitting}
              className={errors.email ? "border-red-500" : ""}
              maxLength={255}
              {...register("email")}
            />
            {errors.email && (
              <p className="text-sm text-red-600">{errors.email.message}</p>
            )}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="company">Company/Organization</Label>
          <Input
            id="company"
            type="text"
            placeholder="Your Company Name"
            disabled={isSubmitting}
            className={errors.company ? "border-red-500" : ""}
            maxLength={100}
            {...register("company")}
          />
          {errors.company && (
            <p className="text-sm text-red-600">{errors.company.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="message">Project Details *</Label>
          <Textarea
            id="message"
            placeholder="Tell us about your project, timeline, and any specific requirements..."
            className={`min-h-[120px] ${errors.message ? "border-red-500" : ""}`}
            disabled={isSubmitting}
            maxLength={5000}
            {...register("message")}
          />
          <div className="flex justify-between items-center">
            {errors.message ? (
              <p className="text-sm text-red-600">{errors.message.message}</p>
            ) : (
              <div></div>
            )}
            <p className="text-xs text-muted-foreground">
              {messageValue.length}/5000 characters
            </p>
          </div>
        </div>

        <Button 
          type="submit" 
          size="lg" 
          className="w-full bg-primary hover:bg-primary/90" 
          disabled={isSubmitting || submitStatus === "rate-limited"}
        >
          {isSubmitting ? (
            <>
              <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin mr-2" />
              Sending Message...
            </>
          ) : (
            <>
              <Send className="w-5 h-5 mr-2" />
              Send Secure Message
            </>
          )}
        </Button>
      </form>

      <div className="mt-6 pt-6 border-t border-border text-center">
        <p className="text-sm text-muted-foreground">
          Or email us directly at{" "}
          <a href="mailto:hello@rajrsoftware.com" className="text-primary hover:underline font-medium">
            hello@rajrsoftware.com
          </a>
        </p>
        <div className="flex items-center justify-center space-x-4 mt-3 text-xs text-muted-foreground">
          <div className="flex items-center space-x-1">
            <Shield className="w-3 h-3" />
            <span>Spam filtered</span>
          </div>
          <div className="flex items-center space-x-1">
            <CheckCircle className="w-3 h-3" />
            <span>Input validated</span>
          </div>
        </div>
      </div>
    </Card>
  )
}