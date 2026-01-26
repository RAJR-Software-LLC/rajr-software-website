import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Code2,
  LayoutTemplate,
  Compass,
  Handshake,
  Wrench,
  Plug,
} from "lucide-react";

const services = [
  {
    icon: Code2,
    title: "Custom Software Development",
    description:
      "We design and build custom web applications, internal tools, and APIs tailored to how your organization actually works. Every solution is built to be maintainable, scalable, and fully owned by you.",
  },
  {
    icon: LayoutTemplate,
    title: "Websites Beyond Templates",
    description:
      "We create modern, performant websites without relying on page builders or rented platforms. You get a site that grows with your business, backed by real developers and full ownership of your code and domain.",
  },
  {
    icon: Compass,
    title: "Consulting & Technical Strategy",
    description:
      "We help you make confident technical decisions. From evaluating your current setup to planning future improvements, we translate complex tradeoffs into clear, practical guidance.",
  },
  {
    icon: Handshake,
    title: "Retainers & Ongoing Support",
    description:
      "For organizations that need consistent technical support, we offer retainer-based partnerships. We become an extension of your team, providing improvements, updates, and reliable long-term care.",
  },
  {
    icon: Wrench,
    title: "Maintenance Subscriptions",
    description:
      "After a one-time project, our maintenance plans keep your software secure, up to date, and running smoothly, without requiring a full retainer or long-term commitment.",
  },
  {
    icon: Plug,
    title: "Integrations & Automation",
    description:
      "We connect systems and automate workflows to reduce manual work and improve efficiency. From third-party tools to custom APIs, we help your technology work better together.",
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
            What we do
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Thoughtful software services, designed around real people and real
            businesses.
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Our services support small businesses and growing organizations at
            every stage, from early ideas to long-term support, without
            templates, lock-in, or unnecessary complexity.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Card
              key={service.title}
              className="group hover:border-foreground/20 transition-colors duration-300 bg-card/50"
            >
              <CardHeader>
                <div className="flex items-center gap-4 mb-2">
                  <div className="flex size-10 items-center justify-center rounded-lg bg-accent">
                    <service.icon className="size-5 text-foreground" />
                  </div>
                </div>
                <CardTitle className="text-lg">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground leading-relaxed">
                  {service.description}
                </CardDescription>
                {/* <button
                  type="button"
                  className="mt-4 text-sm font-medium text-foreground underline-offset-4 hover:underline"
                >
                  read more
                </button> */}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
