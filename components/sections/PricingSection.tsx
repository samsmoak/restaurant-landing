"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { SectionEyebrow } from "@/components/shared/SectionEyebrow";
import { ComparisonTable } from "@/components/ui/ComparisonTable";
import { stagger, fadeUp } from "@/lib/motion";

function useCountUp(target: number, duration: number = 1.5, trigger: boolean = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!trigger) return;
    const start = Date.now();
    const tick = () => {
      const elapsed = (Date.now() - start) / 1000;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [trigger, target, duration]);
  return count;
}

function MathCard() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const savings = useCountUp(23052, 1.8, inView);

  return (
    <div ref={ref} style={{ maxWidth: 480, margin: "2rem auto 0" }}>
      <div style={{ background: "#F8FAFC", border: "1px solid #E2E8F0", padding: "1.5rem", fontFamily: "var(--font-space)", fontSize: "0.825rem", color: "#475569", lineHeight: 2, borderRadius: 8 }}>
        <p style={{ color: "#0F172A", fontWeight: 600, marginBottom: "0.75rem" }}>
          If you currently do $8,000/month through delivery apps:
        </p>
        <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid #E2E8F0", paddingBottom: "0.5rem", marginBottom: "0.5rem" }}>
          <span>Commission cost:</span>
          <span style={{ color: "#EF4444", fontWeight: 600 }}>~$2,000/mo ($24,000/yr)</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid #E2E8F0", paddingBottom: "0.5rem", marginBottom: "0.5rem" }}>
          <span>Savorar cost:</span>
          <span style={{ color: "#4F46E5", fontWeight: 600 }}>$79/mo ($948/yr)</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span style={{ color: "#0F172A", fontWeight: 700 }}>You save:</span>
          <span style={{ color: "#10B981", fontWeight: 700, fontSize: "1rem" }}>${savings.toLocaleString()}/year</span>
        </div>
      </div>
    </div>
  );
}

export function PricingSection() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="pricing" style={{ background: "#F8FAFC", padding: "8rem 1.5rem" }}>
      <div className="max-w-4xl mx-auto">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }} variants={stagger} className="text-center mb-16">
          <motion.div variants={fadeUp}>
            <SectionEyebrow>Pricing</SectionEyebrow>
          </motion.div>
          <motion.h2 variants={fadeUp} style={{ fontFamily: "var(--font-jakarta)", fontSize: "clamp(1.8rem, 4vw, 3rem)", fontWeight: 700, color: "#0F172A", lineHeight: 1.2, marginBottom: "1rem" }}>
            Honest pricing. No surprises. No commissions.
          </motion.h2>
          <motion.p variants={fadeUp} style={{ fontFamily: "var(--font-inter)", fontSize: "1.05rem", color: "#475569", lineHeight: 1.7 }}>
            One simple fee. The same whether you do 10 orders or 10,000.
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          style={{ background: "#FFFFFF", border: "1px solid #C7D2FE", borderTop: "3px solid #4F46E5", maxWidth: 560, margin: "0 auto", position: "relative", boxShadow: "0 8px 40px rgba(79,70,229,0.08)", borderRadius: 8 }}
        >
          {/* Banner */}
          <div style={{ background: "#EEF2FF", padding: "0.6rem 1rem", textAlign: "center", fontFamily: "var(--font-space)", fontSize: "0.75rem", fontWeight: 700, color: "#4F46E5", letterSpacing: "0.1em", textTransform: "uppercase", borderBottom: "1px solid #C7D2FE" }}>
            Everything Included
          </div>

          <div style={{ padding: "2.5rem 2rem" }}>
            {/* Setup fee */}
            <div className="text-center mb-6">
              <div style={{ fontFamily: "var(--font-space)", fontSize: "clamp(3rem, 8vw, 4.5rem)", fontWeight: 700, color: "#0F172A", lineHeight: 1, letterSpacing: "-0.03em" }}>
                $2,000
              </div>
              <div style={{ fontFamily: "var(--font-inter)", fontSize: "0.85rem", color: "#94A3B8", marginTop: "0.4rem" }}>One-time setup fee</div>
              <div style={{ fontFamily: "var(--font-inter)", fontSize: "0.8rem", color: "#94A3B8" }}>Custom website design + full platform setup</div>
            </div>

            <div style={{ borderTop: "1px solid #E2E8F0", margin: "1.5rem 0" }} />

            {/* Monthly */}
            <div className="text-center mb-6">
              <div style={{ display: "flex", alignItems: "baseline", justifyContent: "center", gap: "0.2rem" }}>
                <span style={{ fontFamily: "var(--font-space)", fontSize: "clamp(2.5rem, 7vw, 4rem)", fontWeight: 700, color: "#4F46E5", lineHeight: 1, letterSpacing: "-0.03em" }}>
                  $79
                </span>
                <span style={{ fontFamily: "var(--font-space)", fontSize: "1.25rem", color: "#94A3B8" }}>/month</span>
              </div>
              <div style={{ fontFamily: "var(--font-inter)", fontSize: "0.8rem", color: "#94A3B8", marginTop: "0.3rem" }}>No contracts. Cancel anytime.</div>
            </div>

            {/* Checklist */}
            <div style={{ borderTop: "1px solid #E2E8F0", paddingTop: "1.5rem", display: "flex", flexDirection: "column", gap: "0.6rem", marginBottom: "1.5rem" }}>
              {[
                "Custom website",
                "Online ordering system",
                "Menu management dashboard",
                "Order management + analytics",
                "Hosting + SSL included",
                "Ongoing support",
                "Zero commission. Forever.",
              ].map((item) => (
                <div key={item} style={{ display: "flex", alignItems: "center", gap: "0.6rem", fontFamily: "var(--font-inter)", fontSize: "0.875rem", color: item.includes("Zero") ? "#4F46E5" : "#0F172A", fontWeight: item.includes("Zero") ? 700 : 400 }}>
                  <span style={{ color: "#4F46E5" }}>✓</span>
                  {item}
                </div>
              ))}
            </div>

            <button
              onClick={() => scrollTo("lead-form")}
              className="w-full py-4 font-bold text-base transition-all rounded-md"
              style={{ background: "#4F46E5", color: "#FFFFFF", fontFamily: "var(--font-space)", letterSpacing: "0.03em" }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "#4338CA"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "#4F46E5"; }}
            >
              Claim Your Spot
            </button>
          </div>
        </motion.div>

        <MathCard />

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.7, delay: 0.2 }} className="mt-16">
          <ComparisonTable />
        </motion.div>
      </div>
    </section>
  );
}
