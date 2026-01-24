"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Mail, ArrowRight } from "lucide-react";

export const heroMetadata = {
  title: "Custom Software Solutions for Growing Organizations | RAJR Software LLC",
  description: "Family-owned software development company delivering high-quality custom solutions, consulting, and ongoing support for businesses and non-profits nationwide.",
}

export function HeroSection() {
  return (
    <section className="relative py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <Badge variant="secondary" className="mb-4">
              Family-Owned Business
            </Badge>
            <h1 className="text-4xl lg:text-6xl font-bold text-balance mb-6">
              Custom Software Solutions for{" "}
              <span className="text-primary">Growing Organizations</span>
            </h1>
            <p className="text-xl text-muted-foreground text-pretty mb-8 leading-relaxed">
              We deliver thoughtful, high-quality software development and
              consulting services tailored to each client&apos;s unique needs.
              Building long-term relationships grounded in trust,
              collaboration, and technical excellence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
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
                Start Your Project
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </div>
          <div className="relative">
            <div className="bg-card border border-border rounded-lg p-6 shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-destructive rounded-full"></div>
                  <div className="w-3 h-3 bg-accent rounded-full"></div>
                  <div className="w-3 h-3 bg-secondary rounded-full"></div>
                </div>
                <span className="text-sm text-muted-foreground">
                  rajrsoftware.com
                </span>
              </div>
              <div className="space-y-3">
                <div className="h-4 bg-muted rounded w-3/4"></div>
                <div className="h-4 bg-muted rounded w-1/2"></div>
                <div className="h-4 bg-primary/20 rounded w-2/3"></div>
                <div className="h-4 bg-muted rounded w-5/6"></div>
                <div className="h-4 bg-secondary/20 rounded w-1/3"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
