"use client";

import { motion } from "framer-motion";
import { SectionEyebrow } from "@/components/shared/SectionEyebrow";
import { PROCESS_STEPS } from "@/lib/constants";
import { stagger, fadeUp } from "@/lib/motion";

export function HowItWorksSection() {
  return (
    <section id="how-it-works" style={{ background: "#F8FAFC", padding: "8rem 1.5rem", position: "relative" }}>
      <div className="max-w-4xl mx-auto">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }} variants={stagger} className="text-center mb-16">
          <motion.div variants={fadeUp}>
            <SectionEyebrow>The Process</SectionEyebrow>
          </motion.div>
          <motion.h2
            variants={fadeUp}
            style={{ fontFamily: "var(--font-jakarta)", fontSize: "clamp(1.8rem, 4vw, 3rem)", fontWeight: 700, color: "#0F172A", lineHeight: 1.2 }}
          >
            From signup to taking orders in 5 days.
          </motion.h2>
        </motion.div>

        <div className="relative">
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 1.5, ease: "easeInOut", delay: 0.3 }}
            className="hidden md:block absolute left-10 top-10 bottom-10"
            style={{ width: 2, background: "linear-gradient(to bottom, #4F46E5, rgba(79,70,229,0.1))", transformOrigin: "top" }}
          />

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.25, delayChildren: 0.2 } } }}
            className="flex flex-col gap-12"
          >
            {PROCESS_STEPS.map((step) => (
              <motion.div
                key={step.number}
                variants={{ hidden: { opacity: 0, x: -30 }, visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } } }}
                className="flex gap-6 md:gap-8 items-start"
              >
                <div
                  className="shrink-0 flex items-center justify-center relative z-10"
                  style={{ width: 80, height: 80, background: "#EEF2FF", border: "2px solid #4F46E5", borderRadius: 8 }}
                >
                  <span style={{ fontFamily: "var(--font-jakarta)", fontSize: "1.5rem", fontWeight: 800, color: "#4F46E5" }}>
                    {step.number}
                  </span>
                </div>

                <div className="flex-1 pt-3">
                  <div className="flex items-center gap-3 mb-2 flex-wrap">
                    <h3 style={{ fontFamily: "var(--font-jakarta)", fontSize: "1.25rem", fontWeight: 700, color: "#0F172A" }}>
                      {step.title}
                    </h3>
                    <span style={{ fontFamily: "var(--font-space)", fontSize: "0.7rem", color: "#4F46E5", background: "#EEF2FF", padding: "0.15rem 0.6rem", border: "1px solid #C7D2FE", borderRadius: 4, letterSpacing: "0.08em", textTransform: "uppercase" }}>
                      {step.duration}
                    </span>
                  </div>
                  <p style={{ fontFamily: "var(--font-inter)", fontSize: "0.9rem", color: "#475569", lineHeight: 1.7 }}>
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center mt-12"
          style={{ fontFamily: "var(--font-inter)", fontStyle: "italic", fontSize: "0.95rem", color: "#94A3B8", lineHeight: 1.7 }}
        >
          We handle all the technical setup. You just need to approve the design and tell your customers where to order.
        </motion.p>
      </div>
    </section>
  );
}
