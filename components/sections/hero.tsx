import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Code2, Lightbulb } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_110%)]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 text-center">
        <div className="flex items-center justify-center gap-2 mb-8">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/50 border border-border text-sm text-muted-foreground">
            <Code2 className="size-4" />
            Software Development & Consulting
          </span>
        </div>

        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl text-balance">
          Custom software you
          <br />
          <span className="text-muted-foreground">actually own.</span>
        </h1>

        <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          Custom software, built with care. We partner with small businesses and
          growing organizations to design, build, and maintain modern software
          that fits your reality. No more renting website templates. With RAJR,
          you work directly with real developers, own everything we create
          together, and gain a long-term technical partner you can trust.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button asChild size="lg" className="gap-2">
            <Link href="#contact">
              Start Your Project
              <ArrowRight className="size-4" />
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="gap-2 bg-transparent"
          >
            <Link href="#services">
              <Lightbulb className="size-4" />
              Explore Services
            </Link>
          </Button>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 gap-8 sm:grid-cols-4">
          {[
            { value: "1-3", label: "Active Projects per Developer" },
            { value: "0", label: "Middlemen" },
            { value: "100%", label: "Client Satisfaction" },
            { value: "24hr", label: "Average Response Time" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl font-bold text-foreground sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
