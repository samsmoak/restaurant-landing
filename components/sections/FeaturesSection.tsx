"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SectionEyebrow } from "@/components/shared/SectionEyebrow";
import { FEATURES } from "@/lib/constants";
import { stagger, fadeUp } from "@/lib/motion";

function BrowserMockup() {
  return (
    <div style={{ background: "#F8FAFC", border: "1px solid #E2E8F0", borderRadius: 8, overflow: "hidden", boxShadow: "0 4px 24px rgba(15,23,42,0.08)" }}>
      {/* Chrome bar */}
      <div style={{ background: "#FFFFFF", padding: "0.75rem 1rem", display: "flex", alignItems: "center", gap: "0.5rem", borderBottom: "1px solid #E2E8F0" }}>
        <div style={{ display: "flex", gap: "0.35rem" }}>
          {["#FF5F56", "#FFBD2E", "#27C93F"].map((c) => (
            <div key={c} style={{ width: 10, height: 10, borderRadius: "50%", background: c }} />
          ))}
        </div>
        <div style={{ flex: 1, background: "#F8FAFC", border: "1px solid #E2E8F0", borderRadius: 4, padding: "0.25rem 0.75rem", fontSize: "0.7rem", color: "#94A3B8", fontFamily: "var(--font-space)" }}>
          yourrestaurant.com
        </div>
      </div>

      {/* Fake website content */}
      <div style={{ padding: "1.5rem" }}>
        <div className="flex justify-between items-center mb-4">
          <div style={{ width: 60, height: 8, background: "#4F46E5", borderRadius: 2 }} />
          <div style={{ display: "flex", gap: "0.5rem" }}>
            {[40, 35, 45].map((w, i) => (
              <div key={i} style={{ width: w, height: 6, background: "#E2E8F0", borderRadius: 2 }} />
            ))}
          </div>
        </div>

        {/* Real restaurant hero photo */}
        <div style={{ width: "100%", height: 130, position: "relative", overflow: "hidden", borderRadius: 6, marginBottom: "1rem" }}>
          <Image
            src="/images/restaurant-hero.jpg"
            alt="Restaurant website preview"
            fill
            style={{ objectFit: "cover", objectPosition: "center" }}
            sizes="(max-width: 768px) 100vw, 460px"
          />
          <div style={{ position: "absolute", inset: 0, background: "rgba(15,23,42,0.35)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "var(--font-jakarta)", fontSize: "0.75rem", fontWeight: 700, color: "#FFFFFF", marginBottom: 6, letterSpacing: "-0.01em" }}>
                Bella Cucina
              </div>
              <div style={{ background: "#4F46E5", padding: "4px 14px", display: "inline-block", fontSize: "0.6rem", color: "#FFFFFF", fontFamily: "var(--font-space)", fontWeight: 700, borderRadius: 4 }}>
                ORDER NOW
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} style={{ background: "#FFFFFF", border: "1px solid #E2E8F0", padding: "0.75rem", borderRadius: 4 }}>
              <div style={{ width: "100%", height: 40, background: "#F1F5F9", borderRadius: 4, marginBottom: 6 }} />
              <div style={{ width: "70%", height: 4, background: "#E2E8F0", borderRadius: 2, marginBottom: 4 }} />
              <div style={{ width: "40%", height: 4, background: "#4F46E5", borderRadius: 2, opacity: 0.5 }} />
            </div>
          ))}
        </div>
      </div>

      {/* Floating badges */}
      <div style={{ position: "relative", margin: "0 1rem 1rem" }}>
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.5 }}
          style={{ position: "absolute", top: -10, left: -10, background: "#4F46E5", padding: "0.3rem 0.7rem", fontSize: "0.65rem", color: "#FFFFFF", fontFamily: "var(--font-space)", fontWeight: 700, letterSpacing: "0.05em", borderRadius: 4 }}
        >
          CUSTOM DESIGN
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.5 }}
          style={{ position: "absolute", top: -10, right: 0, background: "#FFFFFF", border: "1px solid #4F46E5", padding: "0.3rem 0.7rem", fontSize: "0.65rem", color: "#4F46E5", fontFamily: "var(--font-space)", fontWeight: 700, letterSpacing: "0.05em", borderRadius: 4 }}
        >
          MOBILE OPTIMIZED
        </motion.div>
      </div>
    </div>
  );
}

export function FeaturesSection() {
  return (
    <section id="features" style={{ background: "#FFFFFF", padding: "8rem 1.5rem" }}>
      <div className="max-w-6xl mx-auto">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }} variants={stagger} className="text-center mb-16">
          <motion.div variants={fadeUp}>
            <SectionEyebrow>What&apos;s Included</SectionEyebrow>
          </motion.div>
          <motion.h2 variants={fadeUp} style={{ fontFamily: "var(--font-jakarta)", fontSize: "clamp(1.8rem, 4vw, 3rem)", fontWeight: 700, color: "#0F172A", lineHeight: 1.2 }}>
            A complete platform, not a patchwork.
          </motion.h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}>
            <BrowserMockup />
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.06 } } }}>
            {FEATURES.map((feature) => (
              <motion.div
                key={feature.label}
                variants={{ hidden: { opacity: 0, x: 20 }, visible: { opacity: 1, x: 0, transition: { duration: 0.4 } } }}
                className="flex gap-3 items-start py-2.5"
                style={{ borderBottom: "1px solid #F1F5F9" }}
              >
                <span style={{ color: "#4F46E5", fontSize: "0.9rem", marginTop: 2, flexShrink: 0 }}>✓</span>
                <span style={{ fontFamily: "var(--font-space)", fontSize: "0.85rem", fontWeight: 500, color: "#0F172A" }}>
                  {feature.label}
                </span>
              </motion.div>
            ))}

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="mt-6"
              style={{ fontFamily: "var(--font-jakarta)", fontStyle: "italic", fontSize: "1.15rem", color: "#4F46E5", lineHeight: 1.5, fontWeight: 600 }}
            >
              Everything above. $79/month. Commission: $0.00. Always.
            </motion.p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
