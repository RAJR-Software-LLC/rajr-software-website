import { Card } from "@/components/ui/card";
import { Code, Globe, Shield, Zap } from "lucide-react";

export const servicesMetadata = {
  title: "Software Development Services | Custom Solutions & Consulting",
  description: "Comprehensive services including custom software development, consulting & strategy, ongoing support, and integration & automation.",
}

export function ServicesSection() {
  return (
    <section id="services" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Our Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Comprehensive software development services designed to meet
            diverse client needs.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="p-6">
            <Code className="w-10 h-10 text-primary mb-4" />
            <h3 className="text-lg font-semibold mb-2">
              Custom Software Development
            </h3>
            <p className="text-muted-foreground text-sm mb-4">
              Web applications, internal tools, and APIs built to your
              specifications.
            </p>
          </Card>
          <Card className="p-6">
            <Globe className="w-10 h-10 text-secondary mb-4" />
            <h3 className="text-lg font-semibold mb-2">
              Consulting & Strategy
            </h3>
            <p className="text-muted-foreground text-sm mb-4">
              Technical strategy, architecture review, and scalability
              planning.
            </p>
          </Card>
          <Card className="p-6">
            <Shield className="w-10 h-10 text-accent mb-4" />
            <h3 className="text-lg font-semibold mb-2">Ongoing Support</h3>
            <p className="text-muted-foreground text-sm mb-4">
              Retainers for continuous improvements, updates, and
              troubleshooting.
            </p>
          </Card>
          <Card className="p-6">
            <Zap className="w-10 h-10 text-primary mb-4" />
            <h3 className="text-lg font-semibold mb-2">
              Integration & Automation
            </h3>
            <p className="text-muted-foreground text-sm mb-4">
              Streamlining workflows and connecting disparate systems
              efficiently.
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
}
