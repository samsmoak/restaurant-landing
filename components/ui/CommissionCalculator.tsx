"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const PLATFORMS = [
  { name: "Uber Eats", rate: 0.3 },
  { name: "DoorDash", rate: 0.25 },
  { name: "Grubhub", rate: 0.2 },
];

function formatMoney(n: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(n);
}

function AnimatedNumber({ value }: { value: number }) {
  return (
    <motion.span key={value} initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, ease: "easeOut" }}>
      {formatMoney(value)}
    </motion.span>
  );
}

export function CommissionCalculator() {
  const [revenue, setRevenue] = useState(10000);
  const maxSave = Math.round(revenue * 0.3);
  const minSave = Math.round(revenue * 0.2);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      style={{ background: "#FFFFFF", border: "1px solid #C7D2FE", borderTop: "3px solid #4F46E5", padding: "2rem", maxWidth: 640, margin: "0 auto", borderRadius: 8, boxShadow: "0 4px 24px rgba(79,70,229,0.08)" }}
    >
      <p style={{ fontFamily: "var(--font-jakarta)", fontSize: "1.25rem", color: "#0F172A", marginBottom: "1.5rem", fontWeight: 700 }}>
        How much are you losing?
      </p>

      <div className="mb-6">
        <div className="flex justify-between mb-2">
          <label style={{ fontFamily: "var(--font-space)", fontSize: "0.8rem", color: "#94A3B8", letterSpacing: "0.05em", textTransform: "uppercase" }}>
            Monthly online order revenue
          </label>
          <span style={{ fontFamily: "var(--font-space)", fontSize: "1rem", color: "#4F46E5", fontWeight: 700 }}>
            {formatMoney(revenue)}
          </span>
        </div>
        <input type="range" min={1000} max={50000} step={500} value={revenue} onChange={(e) => setRevenue(Number(e.target.value))} className="w-full" aria-label="Monthly revenue slider" />
        <div className="flex justify-between mt-1">
          <span style={{ fontFamily: "var(--font-space)", fontSize: "0.7rem", color: "#94A3B8" }}>$1,000</span>
          <span style={{ fontFamily: "var(--font-space)", fontSize: "0.7rem", color: "#94A3B8" }}>$50,000</span>
        </div>
      </div>

      <div style={{ borderTop: "1px solid #E2E8F0", paddingTop: "1rem" }}>
        <div className="grid grid-cols-3 gap-4 mb-3" style={{ fontFamily: "var(--font-space)", fontSize: "0.7rem", color: "#94A3B8", letterSpacing: "0.1em", textTransform: "uppercase" }}>
          <span>Platform</span>
          <span className="text-center">Commission</span>
          <span className="text-right">Monthly Loss</span>
        </div>

        {PLATFORMS.map((p) => {
          const loss = Math.round(revenue * p.rate);
          return (
            <div key={p.name} className="grid grid-cols-3 gap-4 py-2.5" style={{ borderBottom: "1px solid #F1F5F9" }}>
              <span style={{ fontFamily: "var(--font-inter)", fontSize: "0.875rem", color: "#0F172A" }}>{p.name}</span>
              <span className="text-center" style={{ fontFamily: "var(--font-space)", fontSize: "0.875rem", color: "#94A3B8" }}>{Math.round(p.rate * 100)}%</span>
              <span className="text-right" style={{ fontFamily: "var(--font-space)", fontSize: "0.875rem", color: "#EF4444", fontWeight: 600 }}>
                <AnimatedNumber value={loss} />
              </span>
            </div>
          );
        })}

        {/* Savorar row */}
        <div className="grid grid-cols-3 gap-4 mt-2" style={{ background: "#EEF2FF", border: "1px solid #C7D2FE", padding: "0.75rem 0.5rem", borderRadius: 6 }}>
          <span style={{ fontFamily: "var(--font-space)", fontSize: "0.875rem", color: "#4F46E5", fontWeight: 700 }}>Savorar</span>
          <span className="text-center" style={{ fontFamily: "var(--font-space)", fontSize: "0.875rem", color: "#4F46E5", fontWeight: 700 }}>0%</span>
          <span className="text-right" style={{ fontFamily: "var(--font-space)", fontSize: "0.875rem", color: "#4F46E5", fontWeight: 700 }}>$0</span>
        </div>

        <div className="mt-3 pt-3 flex justify-between items-center" style={{ borderTop: "2px solid #E2E8F0" }}>
          <span style={{ fontFamily: "var(--font-space)", fontSize: "0.8rem", color: "#94A3B8", letterSpacing: "0.05em", textTransform: "uppercase" }}>You save:</span>
          <span style={{ fontFamily: "var(--font-space)", fontSize: "1.2rem", color: "#10B981", fontWeight: 700 }}>
            <AnimatedNumber value={minSave} />–<AnimatedNumber value={maxSave} />/mo
          </span>
        </div>
      </div>

      <motion.p
        key={revenue}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="mt-4 text-center"
        style={{ fontFamily: "var(--font-jakarta)", fontStyle: "italic", fontSize: "1.1rem", color: "#4F46E5", fontWeight: 600 }}
      >
        That&apos;s {formatMoney(minSave * 12)}–{formatMoney(maxSave * 12)}/year.
        Back in your pocket.
      </motion.p>
    </motion.div>
  );
}
