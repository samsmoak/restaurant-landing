"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { FAQItem as FAQItemType } from "@/types";

export function FAQItem({ item }: { item: FAQItemType }) {
  const [open, setOpen] = useState(false);

  return (
    <div style={{ borderBottom: "1px solid #F1F5F9", borderLeft: open ? "3px solid #4F46E5" : "3px solid transparent", transition: "border-color 0.2s" }}>
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-start justify-between py-5 px-4 text-left"
        aria-expanded={open}
        style={{ background: "none", border: "none" }}
      >
        <span style={{ fontFamily: "var(--font-jakarta)", fontSize: "1rem", fontWeight: 600, color: open ? "#0F172A" : "#475569", lineHeight: 1.5, transition: "color 0.2s", paddingRight: "1rem" }}>
          {item.question}
        </span>
        <motion.span animate={{ rotate: open ? 45 : 0 }} transition={{ duration: 0.2 }} style={{ flexShrink: 0, color: "#4F46E5", fontSize: "1.5rem", lineHeight: 1, marginTop: "0.1rem" }}>
          +
        </motion.span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            style={{ overflow: "hidden" }}
          >
            <div style={{ padding: "0 1rem 1.5rem", fontFamily: "var(--font-inter)", fontSize: "0.9rem", color: "#64748B", lineHeight: 1.8 }}>
              {item.answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
