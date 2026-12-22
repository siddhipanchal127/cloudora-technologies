
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Learn how Cloudora Technologies collects, uses and protects information shared through its website and enquiry forms.",
};

const sections = [
  {
    title: "1. Information We Collect",
    content:
      "When you contact us through our enquiry form, we may collect your name, email address, selected service, project details and any optional information you choose to provide, such as your estimated budget.",
  },
  {
    title: "2. How We Use Your Information",
    content:
      "We use the information you provide to respond to enquiries, understand your project requirements, communicate with you, prepare proposals and provide requested digital services.",
  },
  {
    title: "3. How Information Is Processed",
    content:
      "Enquiry information may be processed through service providers used to operate our website and manage communications, including Vercel for website hosting, Resend for email delivery, Telegram for enquiry notifications and Google Sheets for enquiry management.",
  },
  {
    title: "4. Sharing of Information",
    content:
      "We do not sell your personal information. Information may be shared with the service providers mentioned above when necessary to operate our website, manage enquiries or deliver requested services. We may also disclose information where required by applicable law.",
  },
  {
    title: "5. Data Security and Retention",
    content:
      "We take reasonable steps to protect information shared with us. Information is retained only for as long as reasonably necessary for communication, service delivery, record keeping or applicable legal requirements. No online transmission or storage system can be guaranteed to be completely secure.",
  },
  {
    title: "6. Cookies and Website Technologies",
    content:
      "Our website may use essential browser storage or technical technologies to support website functionality and preferences. Third-party service providers may also process technical information when their services are used.",
  },
  {
    title: "7. External Services and Links",
    content:
      "Our website may contain links to third-party platforms such as WhatsApp. Those platforms operate under their own privacy policies and terms. We are not responsible for their independent privacy practices.",
  },
  {
    title: "8. Your Choices",
    content:
      "You may contact us to ask about personal information you have shared, request a correction or raise a privacy-related concern. We will review requests in accordance with applicable requirements.",
  },
  {
    title: "9. Updates to This Policy",
    content:
      "We may update this Privacy Policy when our services, website features or data practices change. The updated version will be published on this page with a revised date.",
  },
];

export default function PrivacyPolicyPage() {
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
          Privacy <span style={{ color: "var(--accent)" }}>Policy.</span>
        </h1>

        <p style={{ color: "var(--muted)", lineHeight: 1.8 }}>
          Your privacy matters. This page explains how Cloudora Technologies
          handles information shared through this website and its enquiry
          channels.
        </p>

        <p style={{ color: "var(--muted)", fontSize: "13px", marginTop: "18px" }}>
          Last updated: 22 December 2026
        </p>

        <div
          style={{
            marginTop: "42px",
            display: "grid",
            gap: "28px",
          }}
        >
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

        <section style={{ marginTop: "42px" }}>
          <h2 style={{ fontSize: "20px", marginBottom: "10px" }}>
            10. Contact Us
          </h2>
          <p style={{ color: "var(--muted)", lineHeight: 1.9 }}>
            For privacy-related questions or requests, contact us at:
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
