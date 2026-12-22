
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy",
  description:
    "Review the refund, cancellation and project payment policy for Cloudora Technologies digital services.",
};

const sections = [
  {
    title: "1. Our Services",
    content:
      "Cloudora Technologies provides website development, landing pages, graphic design, logo creation, branding, posters, e-commerce websites and other digital services.",
  },
  {
    title: "2. Project Cancellation",
    content:
      "Clients may request cancellation by contacting us through our official email. Cancellation requests will be reviewed according to the project stage, work already completed and the payment terms agreed before the project started.",
  },
  {
    title: "3. Refund Eligibility",
    content:
      "Refund eligibility depends on the agreed project terms and the amount of work already completed. Payments for completed work, delivered designs, development milestones or services already provided may not be refundable, subject to applicable law and the agreed terms.",
  },
  {
    title: "4. Advance Payments",
    content:
      "If an advance payment is agreed, it may be used to reserve project time and begin project work. Any refund request will be assessed based on the work completed, costs incurred and the original payment agreement.",
  },
  {
    title: "5. Digital Deliverables",
    content:
      "Once a digital deliverable has been approved and delivered, refund requests may not be accepted except where required by applicable law or where otherwise agreed in writing.",
  },
  {
    title: "6. Third-Party Costs",
    content:
      "Domain registration, hosting, premium plugins, software subscriptions and other third-party purchases may be subject to separate provider policies. Refunds for such costs depend on the relevant provider's terms and conditions.",
  },
  {
    title: "7. Delays and Project Changes",
    content:
      "Project timelines may change due to delayed content, feedback, approvals or additional requirements. Changes to the original scope will be discussed with the client and may involve additional charges.",
  },
  {
    title: "8. How to Request a Refund or Cancellation",
    content:
      "Send your request to our official email address with your name, project details, payment information and reason for the request. We will review it and communicate the next steps.",
  },
  {
    title: "9. Policy Updates",
    content:
      "We may update this policy when our services or operating practices change. The latest version will be published on this page.",
  },
];

export default function RefundPolicyPage() {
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
          Refund & <span style={{ color: "var(--accent)" }}>Cancellation.</span>
        </h1>

        <p style={{ color: "var(--muted)", lineHeight: 1.8 }}>
          Please review this policy before purchasing or starting a project
          with Cloudora Technologies.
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
            10. Contact Us
          </h2>
          <p style={{ color: "var(--muted)", lineHeight: 1.9 }}>
            For refund or cancellation requests, contact:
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
