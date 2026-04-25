"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

// Hand-drawn snake path going top → bottom with 3 wiggles
const PATH =
  "M 30 8 C 55 28 5 50 30 72 C 55 94 5 116 30 138 C 52 156 12 170 28 184";
const ARROWHEAD = "M 16 172 L 28 188 L 40 172";

interface Props {
  className?: string;
  color?: string;
}

export function SquigglyArrow({ className, color = "#4F46E5" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });

  return (
    <div
      ref={ref}
      className={className}
      style={{ display: "flex", justifyContent: "center", pointerEvents: "none" }}
    >
      <svg width="56" height="192" viewBox="0 0 56 192" fill="none">
        <motion.path
          d={PATH}
          stroke={color}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={inView ? { pathLength: 1, opacity: 0.6 } : {}}
          transition={{ duration: 1.6, ease: "easeInOut" }}
        />
        <motion.path
          d={ARROWHEAD}
          stroke={color}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 0.6 } : {}}
          transition={{ duration: 0.35, delay: 1.4 }}
        />
      </svg>
    </div>
  );
}
