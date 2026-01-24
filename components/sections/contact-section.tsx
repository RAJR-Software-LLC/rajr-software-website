import { ContactForm } from "@/components/contact-form";

export const contactMetadata = {
  title: "Contact RAJR Software LLC - Get Your Project Started",
  description: "Ready to discuss your project? Send us a message and we'll get back to you within 24 hours. Secure & spam-protected.",
}

export function ContactSection() {
  return (
    <section id="contact" className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">Contact Us</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Ready to start your project? Get in touch and let&apos;s discuss
            how we can help transform your business.
          </p>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
