import { Card } from "@/components/ui/card";

const values = [
  {
    title: "Integrity",
    desc: "Transparent and ethical practices in every engagement.",
  },
  {
    title: "Innovation",
    desc: "Constantly exploring new technologies and approaches.",
  },
  {
    title: "Collaboration",
    desc: "Working closely with clients as true partners.",
  },
  {
    title: "Quality",
    desc: "Delivering solutions that exceed expectations.",
  },
  {
    title: "Adaptability",
    desc: "Agile and responsive to client needs and evolving markets.",
  },
];

export const valuesMetadata = {
  title: "Our Core Values | RAJR Software LLC",
  description: "Integrity, innovation, collaboration, quality, and adaptability guide every project and client relationship.",
}

export function ValuesSection() {
  return (
    <section id="values" className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Our Core Values
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            The principles that guide every project and client relationship.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
          {values.map((value, index) => (
            <Card key={index} className="p-6 text-center">
              <h3 className="text-lg font-semibold mb-2">{value.title}</h3>
              <p className="text-muted-foreground text-sm">{value.desc}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
