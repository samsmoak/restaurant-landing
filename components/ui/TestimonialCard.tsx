import type { TestimonialData } from "@/types";

export function TestimonialCard({ testimonial }: { testimonial: TestimonialData }) {
  return (
    <div style={{ background: "#FFFFFF", border: "1px solid #E2E8F0", padding: "2rem", display: "flex", flexDirection: "column", gap: "1rem", position: "relative", borderRadius: 8, boxShadow: "0 2px 16px rgba(15,23,42,0.06)" }}>
      <div style={{ position: "absolute", top: "1rem", right: "1.5rem", fontFamily: "var(--font-jakarta)", fontSize: "4rem", color: "rgba(79,70,229,0.1)", lineHeight: 1, fontWeight: 700, userSelect: "none" }}>
        &ldquo;
      </div>

      <div style={{ display: "flex", gap: "0.2rem" }}>
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <span key={i} style={{ color: "#4F46E5", fontSize: "0.9rem" }}>★</span>
        ))}
      </div>

      <p style={{ fontFamily: "var(--font-inter)", fontSize: "0.9rem", color: "#475569", lineHeight: 1.8, fontStyle: "italic", flex: 1 }}>
        &ldquo;{testimonial.quote}&rdquo;
      </p>

      <div>
        <div style={{ fontFamily: "var(--font-jakarta)", fontWeight: 700, color: "#0F172A", fontSize: "0.95rem" }}>
          {testimonial.name}
        </div>
        <div style={{ fontFamily: "var(--font-inter)", fontSize: "0.8rem", color: "#94A3B8", marginTop: "0.2rem" }}>
          {testimonial.restaurant}
        </div>
      </div>
    </div>
  );
}
