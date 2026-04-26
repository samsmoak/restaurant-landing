import Link from "next/link";

export const metadata = {
  title: "Privacy Policy — Savorar",
};

export default function PrivacyPage() {
  return (
    <main
      style={{
        background: "#09090B",
        color: "#FAFAFA",
        minHeight: "100vh",
        padding: "8rem 1.5rem",
      }}
    >
      <div style={{ maxWidth: 720, margin: "0 auto" }}>
        <Link
          href="/"
          style={{
            fontFamily: "var(--font-space)",
            fontSize: "0.8rem",
            color: "#6366F1",
            textDecoration: "none",
            letterSpacing: "0.05em",
            textTransform: "uppercase",
            display: "inline-block",
            marginBottom: "2rem",
          }}
        >
          ← Back to Savorar
        </Link>

        <h1
          style={{
            fontFamily: "var(--font-jakarta)",
            fontSize: "2.5rem",
            fontWeight: 600,
            color: "#FAFAFA",
            marginBottom: "0.5rem",
          }}
        >
          Privacy Policy
        </h1>
        <p
          style={{
            fontFamily: "var(--font-space)",
            fontSize: "0.8rem",
            color: "#71717A",
            marginBottom: "3rem",
          }}
        >
          Last updated: January 2025
        </p>

        <div
          style={{
            fontFamily: "var(--font-inter)",
            fontSize: "0.95rem",
            color: "#71717A",
            lineHeight: 1.8,
            display: "flex",
            flexDirection: "column",
            gap: "2rem",
          }}
        >
          <section>
            <h2 style={{ fontFamily: "var(--font-jakarta)", color: "#FAFAFA", fontSize: "1.25rem", marginBottom: "0.75rem" }}>
              1. Information We Collect
            </h2>
            <p>
              When you submit an inquiry through our website, we collect your restaurant name, contact
              information (name, phone, email), location, and revenue information. This information is
              used solely to contact you about Savorar&apos;s services.
            </p>
          </section>

          <section>
            <h2 style={{ fontFamily: "var(--font-jakarta)", color: "#FAFAFA", fontSize: "1.25rem", marginBottom: "0.75rem" }}>
              2. How We Use Your Information
            </h2>
            <p>
              We use the information you provide to follow up on your inquiry, schedule onboarding
              calls, and improve our services. We do not sell, rent, or share your information with
              third parties for marketing purposes.
            </p>
          </section>

          <section>
            <h2 style={{ fontFamily: "var(--font-jakarta)", color: "#FAFAFA", fontSize: "1.25rem", marginBottom: "0.75rem" }}>
              3. Data Security
            </h2>
            <p>
              All data is transmitted over SSL and stored securely. We take reasonable precautions to
              protect your information from unauthorized access.
            </p>
          </section>

          <section>
            <h2 style={{ fontFamily: "var(--font-jakarta)", color: "#FAFAFA", fontSize: "1.25rem", marginBottom: "0.75rem" }}>
              4. Contact
            </h2>
            <p>
              If you have questions about this privacy policy or your data, contact us at{" "}
              <span style={{ color: "#6366F1" }}>privacy@savorar.com</span>.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
