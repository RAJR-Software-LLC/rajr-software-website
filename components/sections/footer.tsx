import Link from "next/link";
import LogoLink from "../logo-link";

const footerLinks = {
  company: [
    { name: "About Us", href: "#about" },
    { name: "Contact", href: "#contact" },
  ],
  legal: [
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms of Service", href: "/terms" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="flex justify-between items-start gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <LogoLink />
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
              Thoughtful software for small businesses and growing
              organizations, built by real people.
            </p>
          </div>

          <div className="flex gap-12">
            {/* Company */}
            <div>
              <h3 className="text-sm font-semibold text-foreground">Company</h3>
              <ul className="mt-4 space-y-3">
                {footerLinks.company.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h3 className="text-sm font-semibold text-foreground">Legal</h3>
              <ul className="mt-4 space-y-3">
                {footerLinks.legal.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} RAJR Software LLC. All rights
            reserved.
          </p>
          <span className="text-4xl font-medium font-serif tracking-tight text-foreground inline-flex items-center gap-1">
            rajr
            <span className="text-3xl font-normal text-muted-foreground font-sans">
              software
            </span>
          </span>
        </div>
      </div>
    </footer>
  );
}
