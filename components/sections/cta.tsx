"use client";

import { Button } from "@/components/ui/button";
import { Mail, ArrowRight } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-balance">
          Ready to Transform Your Business with Custom Software?
        </h2>
        <p className="text-xl text-muted-foreground mb-8 text-pretty">
          Let&apos;s discuss how we can help you harness the power of
          technology to solve complex challenges efficiently and innovatively.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            size="lg"
            className="bg-primary hover:bg-primary/90"
            onClick={() =>
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            <Mail className="w-5 h-5 mr-2" />
            Get Started Today
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
}
