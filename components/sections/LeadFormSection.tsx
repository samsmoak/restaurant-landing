"use client";

import { motion } from "framer-motion";
import { SectionEyebrow } from "@/components/shared/SectionEyebrow";
import { LeadForm } from "@/components/ui/LeadForm";
import { fadeUp, stagger } from "@/lib/motion";

export function LeadFormSection() {
  return (
    <section id="lead-form" style={{ background: "#4F46E5", padding: "8rem 1.5rem", position: "relative", overflow: "hidden" }}>
      {/* Subtle grid texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
      {/* Bottom violet gradient */}
      <div className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(to bottom right, rgba(124,58,237,0.3) 0%, transparent 60%)" }} />

      <div className="relative z-10 max-w-3xl mx-auto">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }} variants={stagger} className="text-center mb-4">
          <motion.div variants={fadeUp}>
            <SectionEyebrow light>Get Started</SectionEyebrow>
          </motion.div>
          <motion.h2
            variants={fadeUp}
            style={{ fontFamily: "var(--font-jakarta)", fontSize: "clamp(2rem, 5vw, 4rem)", fontWeight: 700, fontStyle: "italic", color: "#FFFFFF", lineHeight: 1.1, marginBottom: "1rem" }}
          >
            Claim your custom restaurant website.
          </motion.h2>
          <motion.p
            variants={fadeUp}
            style={{ fontFamily: "var(--font-inter)", fontSize: "1rem", color: "#C7D2FE", lineHeight: 1.7, marginBottom: "0.75rem" }}
          >
            Fill out the form below and our team will reach out within 24 hours to schedule your onboarding call. No pressure. No commitment.
          </motion.p>
          <motion.p
            variants={fadeUp}
            style={{ fontFamily: "var(--font-space)", fontSize: "0.75rem", color: "#A5B4FC", letterSpacing: "0.05em", marginBottom: "2.5rem" }}
          >
            We only onboard 10 new restaurants per month to ensure quality.
          </motion.p>
        </motion.div>

        {/* Form card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          style={{ background: "#FFFFFF", padding: "2.5rem 2rem", borderRadius: 8, boxShadow: "0 24px 64px rgba(0,0,0,0.2)" }}
        >
          <LeadForm />
        </motion.div>

        {/* Trust signals */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          {[
            { icon: "🔒", text: "Your information is private and never shared." },
            { icon: "✓", text: "Response within 24 hours guaranteed" },
          ].map((item) => (
            <span key={item.text} style={{ fontFamily: "var(--font-space)", fontSize: "0.75rem", color: "#A5B4FC", display: "flex", alignItems: "center", gap: "0.3rem" }}>
              <span>{item.icon}</span>
              {item.text}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
