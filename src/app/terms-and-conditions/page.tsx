
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and conditions for website development, graphic design, branding and digital services offered by Cloudora Technologies.",
};

const sections = [
  {
    title: "1. About Cloudora Technologies",
    content:
      "Cloudora Technologies is an independently operated digital services brand offering website development, graphic design, branding and other creative and technical services.",
  },
  {
    title: "2. Services We Offer",
    content:
      "Our services may include business websites, landing pages, e-commerce websites, cafe and restaurant websites, logos, posters, graphic design, branding, social media creatives, web applications and business automation solutions.",
  },
  {
    title: "3. Project Scope and Pricing",
    content:
      "The project scope, deliverables, estimated timeline, pricing and other requirements will be discussed and confirmed with the client before work begins. Additional requests outside the agreed scope may involve extra charges.",
  },
  {
    title: "4. Payments",
    content:
      "Payment terms will be communicated and agreed upon before project commencement. Any applicable advance payment, milestone payment or remaining balance must be paid according to the agreed arrangement.",
  },
  {
    title: "5. Revisions and Changes",
    content:
      "The number of revisions included will depend on the selected package or written project agreement. Major changes, additional features or work beyond the agreed scope may require a revised quotation.",
  },
  {
    title: "6. Client Responsibilities",
    content:
      "Clients are responsible for providing accurate project information, required content, images, brand assets and feedback in a timely manner. Clients must have the necessary rights or permissions to use materials they provide.",
  },
  {
    title: "7. Intellectual Property",
    content:
      "Ownership and usage rights for final approved deliverables will be governed by the agreed project terms. Unless otherwise agreed, ownership of custom final deliverables transfers to the client after full payment. Pre-existing tools, reusable components and third-party materials remain subject to their respective rights and licences.",
  },
  {
    title: "8. Project Timelines and Delivery",
    content:
      "Estimated timelines depend on project complexity, timely client feedback and availability of required content. Delays in receiving information, approvals or payments may affect delivery dates.",
  },
  {
    title: "9. Third-Party Services",
    content:
      "Some projects may require third-party services such as domain registration, hosting, plugins, software subscriptions or payment providers. Their fees, availability and terms may be separate from Cloudora's service charges.",
  },
  {
    title: "10. Limitation of Responsibility",
    content:
      "We aim to provide reliable and professional services but cannot guarantee uninterrupted operation of third-party platforms, search engine rankings, business results or outcomes outside our reasonable control. Nothing in these terms excludes responsibilities that cannot legally be excluded.",
  },
  {
    title: "11. Changes to These Terms",
    content:
      "These Terms & Conditions may be updated when our services or operating practices change. Updated terms will be published on this page.",
  },
];

export default function TermsPage() {
  return (
    <main className="section">
      <div className="container" style={{ maxWidth: "900px" }}>
        <div className="section-label">LEGAL INFORMATION</div>

        <h1
          style={{
            fontFamily: "Manrope, sans-serif",
            fontSize: "clamp(36px, 6vw, 58px)",
            fontWeight: 800,
            letterSpacing: "-0.05em",
            margin: "20px 0",
          }}
        >
          Terms & <span style={{ color: "var(--accent)" }}>Conditions.</span>
        </h1>

        <p style={{ color: "var(--muted)", lineHeight: 1.8 }}>
          Please read these terms before using our website or requesting
          services from Cloudora Technologies.
        </p>

        <p style={{ color: "var(--muted)", fontSize: "13px", marginTop: "18px" }}>
          Last updated: 22 December 2026
        </p>

        <div style={{ marginTop: "42px", display: "grid", gap: "28px" }}>
          {sections.map((section) => (
            <section key={section.title}>
              <h2 style={{ fontSize: "20px", marginBottom: "10px" }}>
                {section.title}
              </h2>
              <p style={{ color: "var(--muted)", lineHeight: 1.9 }}>
                {section.content}
              </p>
            </section>
          ))}
        </div>

        <section style={{ marginTop: "36px" }}>
          <h2 style={{ fontSize: "20px", marginBottom: "10px" }}>
            12. Contact Us
          </h2>
          <p style={{ color: "var(--muted)", lineHeight: 1.9 }}>
            For questions about these terms, contact:
          </p>
          <a
            href="mailto:siddhipanchal226@gmail.com"
            style={{ color: "var(--accent)", fontWeight: 700 }}
          >
            siddhipanchal226@gmail.com
          </a>
        </section>

        <div style={{ marginTop: "48px" }}>
          <Link href="/" style={{ color: "var(--accent)" }}>
            ← Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
