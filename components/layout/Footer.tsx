"use client";

import Link from "next/link";

export function Footer() {
  return (
    <footer id="footer" style={{ background: "#0F172A", padding: "3rem 1.5rem" }}>
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div>
          <div className="flex items-center gap-1.5 mb-2">
            <span style={{ fontFamily: "var(--font-jakarta)", fontSize: "1.5rem", fontWeight: 800, color: "#FFFFFF", letterSpacing: "-0.02em" }}>
              Savorar
            </span>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#4F46E5", display: "block" }} />
          </div>
          <p style={{ fontFamily: "var(--font-inter)", fontSize: "0.875rem", color: "#64748B", maxWidth: 320, lineHeight: 1.6 }}>
            The commission-free ordering platform for independent restaurants.
          </p>
        </div>

        <nav className="flex flex-wrap gap-6">
          {["Features", "Pricing", "FAQ"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              style={{ fontFamily: "var(--font-inter)", fontSize: "0.875rem", color: "#64748B", textDecoration: "none", transition: "color 0.2s" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#A5B4FC")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#64748B")}
            >
              {item}
            </a>
          ))}
          <Link href="/privacy" style={{ fontFamily: "var(--font-inter)", fontSize: "0.875rem", color: "#64748B", textDecoration: "none" }}>
            Privacy Policy
          </Link>
          <Link href="/terms" style={{ fontFamily: "var(--font-inter)", fontSize: "0.875rem", color: "#64748B", textDecoration: "none" }}>
            Terms of Service
          </Link>
        </nav>
      </div>

      <div className="max-w-7xl mx-auto mt-8 pt-6" style={{ borderTop: "1px solid #1E293B" }}>
        <p style={{ fontFamily: "var(--font-space)", fontSize: "0.75rem", color: "#475569", letterSpacing: "0.05em" }}>
          © 2025 Savorar. Built for independent restaurants.
        </p>
      </div>
    </footer>
  );
}
