"use client"

import { Button } from "@/components/ui/button";
import { Mail } from "lucide-react";

export function Navigation() {
  return (
    <nav className="sticky top-0 z-50 border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="40"
                height="40"
                viewBox="0 0 40 40"
                role="img"
                aria-label="R logo"
              >
                <defs>
                  <linearGradient id="g" x1="100%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#2F3731" />
                    <stop offset="50%" stopColor="#556B2F" />
                    <stop offset="100%" stopColor="#C1A15B" />
                  </linearGradient>
                </defs>

                <rect
                  x="0"
                  y="0"
                  width="40"
                  height="40"
                  rx="8"
                  ry="8"
                  fill="url(#g)"
                />

                <text
                  x="50%"
                  y="50%"
                  fill="#FFFFFF"
                  fontFamily="system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
                  fontWeight="700"
                  fontSize="18"
                  textAnchor="middle"
                  dominantBaseline="middle"
                >
                  R
                </text>
              </svg>
            </div>
            <span className="font-semibold text-lg">RAJR Software LLC</span>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <a
              href="#about"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              About
            </a>
            <a
              href="#services"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Services
            </a>
            <a
              href="#values"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Values
            </a>
            <Button
              size="sm"
              className="bg-primary hover:bg-primary/90"
              onClick={() =>
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              <Mail className="w-4 h-4 mr-2" />
              Contact Us
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
