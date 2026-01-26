import { Metadata } from "next";
import { LegalPageLayout } from "@/components/legal-page-layout";

export const metadata: Metadata = {
  title: "Privacy Policy | RAJR Software LLC",
  description:
    "Learn how RAJR Software LLC collects, uses, and protects your personal information.",
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout title="Privacy Policy" lastUpdated="January 25, 2026">
      <section>
        <h2 className="text-2xl font-semibold text-foreground mb-4">
          Introduction
        </h2>
        <p>
          RAJR Software LLC (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or
          &ldquo;us&rdquo;) respects your privacy and is committed to protecting
          your personal data. This privacy policy explains how we collect, use,
          disclose, and safeguard your information when you visit our website or
          use our services.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-foreground mb-4">
          Information We Collect
        </h2>
        <p className="mb-4">
          We may collect information about you in a variety of ways, including:
        </p>
        <h3 className="text-lg font-medium text-foreground mb-2">
          Personal Data
        </h3>
        <p className="mb-4">
          When you contact us or request our services, we may collect personally
          identifiable information such as your name, email address, phone
          number, company name, and any other information you voluntarily
          provide.
        </p>
        <h3 className="text-lg font-medium text-foreground mb-2">Usage Data</h3>
        <p>
          We may automatically collect certain information when you visit our
          website, including your IP address, browser type, operating system,
          referring URLs, and information about how you interact with our site.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-foreground mb-4">
          How We Use Your Information
        </h2>
        <p className="mb-4">
          We use the information we collect for various purposes, including to:
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>Respond to your inquiries and provide customer support</li>
          <li>Deliver the services you request</li>
          <li>
            Send you marketing communications (with your consent where required)
          </li>
          <li>Improve our website and services</li>
          <li>Comply with legal obligations</li>
          <li>Protect against fraudulent or illegal activity</li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-foreground mb-4">
          Disclosure of Your Information
        </h2>
        <p className="mb-4">
          We may share your information in the following situations:
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>
            <span className="font-medium text-foreground">
              Service Providers:
            </span>{" "}
            We may share your information with third-party vendors who perform
            services on our behalf, such as hosting, analytics, and email
            delivery.
          </li>
          <li>
            <span className="font-medium text-foreground">
              Legal Requirements:
            </span>{" "}
            We may disclose your information if required by law or in response
            to valid legal requests.
          </li>
          <li>
            <span className="font-medium text-foreground">
              Business Transfers:
            </span>{" "}
            In the event of a merger, acquisition, or sale of assets, your
            information may be transferred to the acquiring entity.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-foreground mb-4">
          Data Security
        </h2>
        <p>
          We implement appropriate technical and organizational measures to
          protect your personal information against unauthorized access,
          alteration, disclosure, or destruction. However, no method of
          transmission over the Internet or electronic storage is 100% secure,
          and we cannot guarantee absolute security.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-foreground mb-4">
          Your Rights
        </h2>
        <p className="mb-4">
          Depending on your location, you may have certain rights regarding your
          personal data, including:
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>The right to access your personal data</li>
          <li>The right to correct inaccurate data</li>
          <li>The right to request deletion of your data</li>
          <li>The right to restrict or object to processing</li>
          <li>The right to data portability</li>
        </ul>
        <p className="mt-4">
          To exercise any of these rights, please contact us using the
          information provided below.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-foreground mb-4">
          Cookies and Tracking Technologies
        </h2>
        <p>
          We may use cookies and similar tracking technologies to enhance your
          experience on our website. You can control cookies through your
          browser settings, but disabling cookies may affect the functionality
          of our site.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-foreground mb-4">
          Third-Party Links
        </h2>
        <p>
          Our website may contain links to third-party websites. We are not
          responsible for the privacy practices or content of these sites. We
          encourage you to review the privacy policies of any third-party sites
          you visit.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-foreground mb-4">
          Children&apos;s Privacy
        </h2>
        <p>
          Our services are not directed to individuals under the age of 18. We
          do not knowingly collect personal information from children. If we
          become aware that we have collected data from a child without parental
          consent, we will take steps to delete that information.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-foreground mb-4">
          Changes to This Policy
        </h2>
        <p>
          We may update this privacy policy from time to time. We will notify
          you of any changes by posting the new policy on this page and updating
          the &ldquo;Last updated&rdquo; date. We encourage you to review this
          policy periodically.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-foreground mb-4">
          Contact Us
        </h2>
        <p>
          If you have any questions about this privacy policy or our data
          practices, please contact us at:
        </p>
        <div className="mt-4 p-6 bg-card rounded-lg border border-border">
          <p className="font-medium text-foreground">RAJR Software LLC</p>
          <p className="mt-2">
            Email:{" "}
            <a
              href="mailto:privacy@rajrsoftware.com"
              className="text-foreground underline hover:no-underline"
            >
              privacy@rajrsoftware.com
            </a>
          </p>
        </div>
      </section>
    </LegalPageLayout>
  );
}
