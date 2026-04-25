"use client";

import { motion } from "framer-motion";
import { SectionEyebrow } from "@/components/shared/SectionEyebrow";
import { TESTIMONIALS } from "@/lib/constants";
import { stagger, fadeUp } from "@/lib/motion";
import type { TestimonialData } from "@/types";

function MarqueeCard({ testimonial }: { testimonial: TestimonialData }) {
  return (
    <div
      style={{
        minWidth: 340,
        maxWidth: 340,
        background: "#FFFFFF",
        border: "1px solid #E2E8F0",
        padding: "1.5rem",
        borderRadius: 8,
        boxShadow: "0 2px 12px rgba(15,23,42,0.05)",
        display: "flex",
        flexDirection: "column",
        gap: "0.75rem",
        flexShrink: 0,
      }}
    >
      <div style={{ display: "flex", gap: "0.2rem" }}>
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <span key={i} style={{ color: "#4F46E5", fontSize: "0.85rem" }}>★</span>
        ))}
      </div>
      <p style={{ fontFamily: "var(--font-inter)", fontSize: "0.875rem", color: "#475569", lineHeight: 1.7, fontStyle: "italic", flex: 1 }}>
        &ldquo;{testimonial.quote}&rdquo;
      </p>
      <div>
        <div style={{ fontFamily: "var(--font-jakarta)", fontWeight: 700, color: "#0F172A", fontSize: "0.9rem" }}>
          {testimonial.name}
        </div>
        <div style={{ fontFamily: "var(--font-inter)", fontSize: "0.75rem", color: "#94A3B8" }}>
          {testimonial.restaurant}
        </div>
      </div>
    </div>
  );
}

export function TestimonialsSection() {
  // Duplicate for seamless loop — Row 1 LTR, Row 2 reversed RTL
  const row1 = [...TESTIMONIALS, ...TESTIMONIALS, ...TESTIMONIALS, ...TESTIMONIALS];
  const row2 = [...[...TESTIMONIALS].reverse(), ...[...TESTIMONIALS].reverse(), ...[...TESTIMONIALS].reverse(), ...[...TESTIMONIALS].reverse()];

  return (
    <section id="testimonials" style={{ background: "#FFFFFF", padding: "8rem 0", overflow: "hidden" }}>
      {/* Heading — centered, with horizontal padding */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={stagger}
        className="text-center mb-16 px-6"
      >
        <motion.div variants={fadeUp}>
          <SectionEyebrow>What Restaurants Say</SectionEyebrow>
        </motion.div>
        <motion.h2
          variants={fadeUp}
          style={{ fontFamily: "var(--font-jakarta)", fontSize: "clamp(1.8rem, 4vw, 3rem)", fontWeight: 700, color: "#0F172A", lineHeight: 1.2 }}
        >
          They stopped paying commission.
          <br />
          You can too.
        </motion.h2>
      </motion.div>

      {/* Marquee rows */}
      <div className="marquee-wrap flex flex-col gap-4">
        {/* Row 1 — scrolls left */}
        <div className="marquee-mask overflow-hidden">
          <div className="marquee-left flex gap-4" style={{ width: "max-content" }}>
            {row1.map((t, i) => (
              <MarqueeCard key={`r1-${i}`} testimonial={t} />
            ))}
          </div>
        </div>

        {/* Row 2 — scrolls right */}
        <div className="marquee-mask overflow-hidden">
          <div className="marquee-right flex gap-4" style={{ width: "max-content" }}>
            {row2.map((t, i) => (
              <MarqueeCard key={`r2-${i}`} testimonial={t} />
            ))}
          </div>
        </div>
      </div>

      {/* Social proof */}
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="text-center mt-12 px-6"
        style={{ fontFamily: "var(--font-jakarta)", fontStyle: "italic", fontSize: "1.25rem", color: "#4F46E5", fontWeight: 600 }}
      >
        Join 200+ independent restaurants who stopped paying commission.
      </motion.p>
    </section>
  );
}
