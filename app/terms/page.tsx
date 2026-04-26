import Link from "next/link";

export const metadata = {
  title: "Terms of Service — Savorar",
};

export default function TermsPage() {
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
          Terms of Service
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
              1. Service Description
            </h2>
            <p>
              Savorar provides independent restaurants with a custom website, online ordering system,
              and management dashboard. The service is offered on a subscription basis at $79/month
              following a one-time setup fee of $2,000.
            </p>
          </section>

          <section>
            <h2 style={{ fontFamily: "var(--font-jakarta)", color: "#FAFAFA", fontSize: "1.25rem", marginBottom: "0.75rem" }}>
              2. Zero Commission Policy
            </h2>
            <p>
              Savorar charges no commission on orders processed through your platform. The monthly
              subscription fee is your only recurring cost. This policy is permanent and will not
              change during the term of your subscription.
            </p>
          </section>

          <section>
            <h2 style={{ fontFamily: "var(--font-jakarta)", color: "#FAFAFA", fontSize: "1.25rem", marginBottom: "0.75rem" }}>
              3. Cancellation
            </h2>
            <p>
              You may cancel your subscription at any time with 30 days notice. Upon cancellation,
              we will provide an export of all your data including menu items, order history, and
              customer information.
            </p>
          </section>

          <section>
            <h2 style={{ fontFamily: "var(--font-jakarta)", color: "#FAFAFA", fontSize: "1.25rem", marginBottom: "0.75rem" }}>
              4. Setup Fee
            </h2>
            <p>
              The $2,000 setup fee is non-refundable once design work has commenced. If you cancel
              prior to design commencement, a full refund will be issued within 5 business days.
            </p>
          </section>

          <section>
            <h2 style={{ fontFamily: "var(--font-jakarta)", color: "#FAFAFA", fontSize: "1.25rem", marginBottom: "0.75rem" }}>
              5. Contact
            </h2>
            <p>
              For questions regarding these terms, contact us at{" "}
              <span style={{ color: "#6366F1" }}>legal@savorar.com</span>.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
