import Image from "next/image";

export function About() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-muted/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24 items-center">
          {/* Left side - Image placeholder with code aesthetic */}
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl bg-card border border-border overflow-hidden">
              <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:2rem_2rem]" />
              <div className="relative h-full flex items-center justify-center p-8">
                <div className="grid grid-cols-2 gap-6 w-full">
                  {/* Jolie */}
                  <div className="flex flex-col items-center">
                    <div className="w-full aspect-square rounded-lg bg-gradient-to-br from-slate-300 to-slate-400 mb-4 overflow-hidden relative">
                      <Image
                        src="/JolieHeadshot.jpg"
                        alt="Jolie Rabideau"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <p className="font-semibold text-foreground text-center">
                      Jolie Rabideau
                    </p>
                    <p className="text-sm text-muted-foreground text-center">
                      Co-founder | Developer
                    </p>
                  </div>

                  {/* Reece */}
                  <div className="flex flex-col items-center">
                    <div className="w-full aspect-square rounded-lg bg-gradient-to-br from-slate-300 to-slate-400 mb-4 overflow-hidden relative">
                      <Image
                        src="/20260104-ReeceHeadshots-1.jpg"
                        alt="Reece Ausmus"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <p className="font-semibold text-foreground text-center">
                      Reece Ausmus
                    </p>
                    <p className="text-sm text-muted-foreground text-center">
                      Co-founder | Developer
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right side - Content */}
          <div>
            <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
              Who we are
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
              Family-owned software, built with care.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              RAJR Software LLC was founded by Jolie and Reece, a small team
              bound together by family, curiosity, and a shared passion for
              technology. Our first projects started with a simple goal: make
              custom software accessible, human, and thoughtful, without the
              barriers, jargon, or lock-in of traditional agencies or templates.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              We&apos;re proud to partner with local and small businesses,
              including our first client, a Louisville nonprofit, to build
              software that fits their real needs. Every line of code we write
              is guided by transparency, collaboration, and care, because we
              believe software should serve people, not the other way around.
            </p>

            <p className="mt-8 text-lg leading-relaxed text-foreground">
              Whether it&apos;s a web application, an internal tool, or a custom
              website, we approach every project with the same mindset: listen
              first, think carefully, build thoughtfully, and support long-term
              growth. When you work with RAJR, you work directly with real
              developers who care about your vision, your success, and the
              people you serve.
            </p>

            {/* Values */}
            {/* <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {[
                { number: "1", title: "Innovation First", description: "We push boundaries with cutting-edge solutions" },
                { number: "2", title: "Client Partnership", description: "Your success is our success - we grow together" },
              ].map((value) => (
                <Card key={value.number} className="bg-card/50">
                  <CardContent className="pt-6">
                    <span className="text-4xl font-bold text-foreground">{value.number}</span>
                    <h3 className="mt-4 font-semibold text-foreground">{value.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
}
