import { Metadata } from "next";
import { LegalPageLayout } from "@/components/legal-page-layout";

export const metadata: Metadata = {
  title: "Terms of Service | RAJR Software LLC",
  description:
    "Read the terms and conditions governing the use of RAJR Software LLC services.",
};

export default function TermsOfServicePage() {
  return (
    <LegalPageLayout title="Terms of Service" lastUpdated="January 25, 2026">
      <section>
        <h2 className="text-2xl font-semibold text-foreground mb-4">
          Agreement to Terms
        </h2>
        <p>
          These Terms of Service (&ldquo;Terms&rdquo;) constitute a legally
          binding agreement between you and RAJR Software LLC (&ldquo;we,&rdquo;
          &ldquo;our,&rdquo; or &ldquo;us&rdquo;) governing your access to and
          use of our website and services. By accessing or using our services,
          you agree to be bound by these Terms. If you do not agree to these
          Terms, please do not use our services.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-foreground mb-4">
          Services Description
        </h2>
        <p>
          RAJR Software LLC provides software development, consulting, and
          related technology services. The specific scope, deliverables,
          timelines, and fees for any engagement will be set forth in a separate
          Statement of Work or service agreement between you and RAJR Software
          LLC.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-foreground mb-4">
          Intellectual Property Rights
        </h2>
        <h3 className="text-lg font-medium text-foreground mb-2">
          Our Intellectual Property
        </h3>
        <p className="mb-4">
          The content, features, and functionality of our website, including but
          not limited to text, graphics, logos, and software, are owned by or
          licensed to RAJR Software LLC and are protected by copyright,
          trademark, and other intellectual property laws.
        </p>
        <h3 className="text-lg font-medium text-foreground mb-2">
          Client Work Product
        </h3>
        <p>
          Unless otherwise specified in a separate written agreement, upon full
          payment for services, clients receive ownership of custom software and
          deliverables specifically created for them. RAJR Software LLC retains
          ownership of pre-existing tools, frameworks, and methodologies used in
          the development process.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-foreground mb-4">
          User Responsibilities
        </h2>
        <p className="mb-4">By using our services, you agree to:</p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>Provide accurate and complete information when requested</li>
          <li>
            Use our services only for lawful purposes and in compliance with
            these Terms
          </li>
          <li>
            Not attempt to gain unauthorized access to our systems or networks
          </li>
          <li>
            Not use our services to transmit malware, viruses, or harmful code
          </li>
          <li>Not infringe upon the intellectual property rights of others</li>
          <li>
            Cooperate with us and provide necessary materials and approvals for
            project completion
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-foreground mb-4">
          Payment Terms
        </h2>
        <p>
          Payment terms for services will be specified in the applicable
          Statement of Work or service agreement. Unless otherwise agreed in
          writing, invoices are due within thirty (30) days of receipt. Late
          payments may be subject to interest charges and may result in
          suspension of services.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-foreground mb-4">
          Confidentiality
        </h2>
        <p>
          Both parties agree to maintain the confidentiality of any proprietary
          or confidential information disclosed during the course of the
          engagement. This obligation survives the termination of these Terms or
          any service agreement.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-foreground mb-4">
          Limitation of Liability
        </h2>
        <p className="mb-4">
          TO THE MAXIMUM EXTENT PERMITTED BY LAW, RAJR SOFTWARE LLC SHALL NOT BE
          LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR
          PUNITIVE DAMAGES, INCLUDING BUT NOT LIMITED TO LOSS OF PROFITS, DATA,
          OR BUSINESS OPPORTUNITIES, ARISING OUT OF OR RELATED TO THESE TERMS OR
          THE USE OF OUR SERVICES.
        </p>
        <p>
          OUR TOTAL LIABILITY FOR ANY CLAIMS ARISING FROM THESE TERMS OR YOUR
          USE OF OUR SERVICES SHALL NOT EXCEED THE TOTAL AMOUNT PAID BY YOU TO
          US IN THE TWELVE (12) MONTHS PRECEDING THE CLAIM.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-foreground mb-4">
          Disclaimer of Warranties
        </h2>
        <p>
          OUR SERVICES ARE PROVIDED &ldquo;AS IS&rdquo; AND &ldquo;AS
          AVAILABLE&rdquo; WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR
          IMPLIED, INCLUDING BUT NOT LIMITED TO IMPLIED WARRANTIES OF
          MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND
          NON-INFRINGEMENT. WE DO NOT WARRANT THAT OUR SERVICES WILL BE
          UNINTERRUPTED, ERROR-FREE, OR COMPLETELY SECURE.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-foreground mb-4">
          Indemnification
        </h2>
        <p>
          You agree to indemnify, defend, and hold harmless RAJR Software LLC
          and its officers, directors, employees, and agents from any claims,
          damages, losses, liabilities, and expenses (including reasonable
          attorneys&apos; fees) arising out of or related to your use of our
          services, your violation of these Terms, or your violation of any
          rights of a third party.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-foreground mb-4">
          Termination
        </h2>
        <p>
          We may terminate or suspend your access to our services at any time,
          with or without cause, and with or without notice. Upon termination,
          your right to use our services will immediately cease. Provisions of
          these Terms that by their nature should survive termination will
          survive, including intellectual property provisions, limitation of
          liability, and indemnification.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-foreground mb-4">
          Governing Law and Dispute Resolution
        </h2>
        <p>
          These Terms shall be governed by and construed in accordance with the
          laws of the State of [Your State], without regard to its conflict of
          law provisions. Any disputes arising from these Terms shall be
          resolved through binding arbitration in accordance with the rules of
          the American Arbitration Association, except that either party may
          seek injunctive relief in any court of competent jurisdiction.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-foreground mb-4">
          Modifications to Terms
        </h2>
        <p>
          We reserve the right to modify these Terms at any time. We will notify
          you of material changes by posting the updated Terms on our website
          and updating the &ldquo;Last updated&rdquo; date. Your continued use
          of our services after such changes constitutes your acceptance of the
          modified Terms.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-foreground mb-4">
          Severability
        </h2>
        <p>
          If any provision of these Terms is found to be invalid or
          unenforceable, that provision shall be enforced to the maximum extent
          permissible, and the remaining provisions shall remain in full force
          and effect.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-foreground mb-4">
          Entire Agreement
        </h2>
        <p>
          These Terms, together with any applicable Statement of Work or service
          agreement, constitute the entire agreement between you and RAJR
          Software LLC regarding the subject matter herein and supersede all
          prior or contemporaneous communications, whether electronic, oral, or
          written.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-foreground mb-4">
          Contact Information
        </h2>
        <p>
          If you have any questions about these Terms, please contact us at:
        </p>
        <div className="mt-4 p-6 bg-card rounded-lg border border-border">
          <p className="font-medium text-foreground">RAJR Software LLC</p>
          <p className="mt-2">
            Email:{" "}
            <a
              href="mailto:legal@rajrsoftware.com"
              className="text-foreground underline hover:no-underline"
            >
              legal@rajrsoftware.com
            </a>
          </p>
        </div>
      </section>
    </LegalPageLayout>
  );
}
