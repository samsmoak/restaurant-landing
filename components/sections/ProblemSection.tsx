"use client";

import { motion } from "framer-motion";
import { SectionEyebrow } from "@/components/shared/SectionEyebrow";
import { CommissionCalculator } from "@/components/ui/CommissionCalculator";
import { fadeUp, stagger } from "@/lib/motion";

export function ProblemSection() {
  return (
    <section id="problem" style={{ background: "#F8FAFC", padding: "8rem 1.5rem", position: "relative" }}>
      <div style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", width: 1, height: 80, background: "linear-gradient(to bottom, #4F46E5, transparent)" }} />

      <div className="max-w-4xl mx-auto">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }} variants={stagger} className="text-center mb-16">
          <motion.div variants={fadeUp}>
            <SectionEyebrow>The Problem</SectionEyebrow>
          </motion.div>
          <motion.h2
            variants={fadeUp}
            style={{ fontFamily: "var(--font-jakarta)", fontSize: "clamp(1.8rem, 4vw, 3rem)", fontWeight: 700, color: "#0F172A", lineHeight: 1.2, marginBottom: "1.5rem" }}
          >
            Every order you take through Uber Eats
            <br />
            is money you&apos;ll never see.
          </motion.h2>
          <motion.p
            variants={fadeUp}
            style={{ fontFamily: "var(--font-inter)", fontSize: "1.1rem", color: "#475569", lineHeight: 1.8, maxWidth: 600, margin: "0 auto 3rem" }}
          >
            You cook the food. You hire the staff. You pay the rent.
            <br />
            And then you hand 15 to 30 cents of every dollar to a delivery app. That&apos;s not a service fee.{" "}
            <span style={{ color: "#0F172A", fontStyle: "italic", fontWeight: 600 }}>That&apos;s a tax on your survival.</span>
          </motion.p>
        </motion.div>

        <CommissionCalculator />
      </div>
    </section>
  );
}
