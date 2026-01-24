import { Card } from "@/components/ui/card";
import { Users, Zap, Shield } from "lucide-react";

export const aboutMetadata = {
  title: "About RAJR Software LLC - Our Mission & Values",
  description: "Learn about our commitment to client-focused solutions, innovation-driven development, and quality-assured software services.",
}

export function AboutSection() {
  return (
    <section id="about" className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            About RAJR Software LLC
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            A forward-thinking software development company specializing in
            delivering high-quality, scalable, and tailored software
            solutions.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          <Card className="p-6 text-center">
            <Users className="w-12 h-12 text-primary mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Client-Focused</h3>
            <p className="text-muted-foreground">
              We work closely with clients as true partners, understanding
              your unique challenges and goals.
            </p>
          </Card>
          <Card className="p-6 text-center">
            <Zap className="w-12 h-12 text-secondary mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Innovation-Driven</h3>
            <p className="text-muted-foreground">
              Constantly exploring new technologies and approaches to deliver
              cutting-edge solutions.
            </p>
          </Card>
          <Card className="p-6 text-center">
            <Shield className="w-12 h-12 text-accent mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Quality Assured</h3>
            <p className="text-muted-foreground">
              Delivering solutions that exceed expectations with transparent
              and ethical practices.
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
}
