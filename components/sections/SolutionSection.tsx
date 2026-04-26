"use client";

import { motion } from "framer-motion";
import { SectionEyebrow } from "@/components/shared/SectionEyebrow";
import { PILLARS } from "@/lib/constants";
import { stagger, fadeUp } from "@/lib/motion";

const ICONS: Record<string, React.ReactNode> = {
  monitor: (
    <svg width="28" height="28" fill="none" viewBox="0 0 24 24">
      <rect x="2" y="3" width="20" height="14" rx="2" stroke="#4F46E5" strokeWidth="1.5" />
      <path d="M8 21h8M12 17v4" stroke="#4F46E5" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  "shopping-bag": (
    <svg width="28" height="28" fill="none" viewBox="0 0 24 24">
      <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" stroke="#4F46E5" strokeWidth="1.5" strokeLinejoin="round" />
      <line x1="3" y1="6" x2="21" y2="6" stroke="#4F46E5" strokeWidth="1.5" />
      <path d="M16 10a4 4 0 01-8 0" stroke="#4F46E5" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  chart: (
    <svg width="28" height="28" fill="none" viewBox="0 0 24 24">
      <path d="M18 20V10M12 20V4M6 20v-6" stroke="#4F46E5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  shield: (
    <svg width="28" height="28" fill="none" viewBox="0 0 24 24">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="#4F46E5" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M9 12l2 2 4-4" stroke="#4F46E5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

export function SolutionSection() {
  return (
    <section id="solution" style={{ background: "#FFFFFF", padding: "8rem 1.5rem", position: "relative" }}>
      <div className="max-w-6xl mx-auto">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }} variants={stagger} className="text-center mb-16">
          <motion.div variants={fadeUp}>
            <SectionEyebrow>The Solution</SectionEyebrow>
          </motion.div>
          <motion.h2
            variants={fadeUp}
            style={{ fontFamily: "var(--font-jakarta)", fontSize: "clamp(1.8rem, 4vw, 3rem)", fontWeight: 700, color: "#0F172A", lineHeight: 1.2, marginBottom: "1rem" }}
          >
            Everything you need.
            <br />
            Nothing taken from your sales.
          </motion.h2>
          <motion.p
            variants={fadeUp}
            style={{ fontFamily: "var(--font-inter)", fontSize: "1.05rem", color: "#475569", maxWidth: 520, margin: "0 auto", lineHeight: 1.7 }}
          >
            Savorar isn&apos;t a marketplace. It&apos;s your restaurant&apos;s own online presence — designed for you, owned by you.
          </motion.p>
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }} variants={stagger} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PILLARS.map((pillar) => (
            <motion.div
              key={pillar.title}
              variants={fadeUp}
              whileHover={{ y: -6, boxShadow: "0 20px 48px rgba(79,70,229,0.1)", transition: { duration: 0.25 } }}
              style={{ background: "#FFFFFF", border: "1px solid #E2E8F0", borderTop: "3px solid #4F46E5", padding: "2rem", cursor: "default" }}
            >
              <div style={{ marginBottom: "1rem", width: 48, height: 48, background: "#EEF2FF", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
                {ICONS[pillar.icon]}
              </div>
              <h3 style={{ fontFamily: "var(--font-jakarta)", fontSize: "1.2rem", fontWeight: 700, color: "#0F172A", marginBottom: "0.75rem" }}>
                {pillar.title}
              </h3>
              <p style={{ fontFamily: "var(--font-inter)", fontSize: "0.9rem", color: "#475569", lineHeight: 1.7 }}>
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
