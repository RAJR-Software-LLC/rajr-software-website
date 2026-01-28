import { BrandTransition } from "@/components/brand-transition";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";
import { Header } from "@/components/sections/header";
import { Hero } from "@/components/sections/hero";
// import { Partners } from "@/components/sections/partners";
import { Services } from "@/components/sections/services";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <Hero />
      <Services />
      {/* <Partners /> */}
      <BrandTransition />
      <About />
      <Contact />
      <Footer />
    </div>
  );
}
