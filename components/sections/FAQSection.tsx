"use client";

import { motion } from "framer-motion";
import { SectionEyebrow } from "@/components/shared/SectionEyebrow";
import { FAQItem } from "@/components/ui/FAQItem";
import { FAQS } from "@/lib/constants";
import { stagger, fadeUp } from "@/lib/motion";

export function FAQSection() {
  return (
    <section id="faq" style={{ background: "#F8FAFC", padding: "8rem 1.5rem" }}>
      <div className="max-w-3xl mx-auto">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }} variants={stagger} className="text-center mb-16">
          <motion.div variants={fadeUp}>
            <SectionEyebrow>Common Questions</SectionEyebrow>
          </motion.div>
          <motion.h2 variants={fadeUp} style={{ fontFamily: "var(--font-jakarta)", fontSize: "clamp(1.8rem, 4vw, 3rem)", fontWeight: 700, color: "#0F172A", lineHeight: 1.2 }}>
            Everything you need to know.
          </motion.h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6 }}
          style={{ background: "#FFFFFF", border: "1px solid #E2E8F0", borderRadius: 8, overflow: "hidden" }}
        >
          {FAQS.map((item) => (
            <FAQItem key={item.question} item={item} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
