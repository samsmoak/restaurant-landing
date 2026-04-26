"use client";

import { Suspense } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { motion, useReducedMotion, useMotionValue, useSpring, useTransform } from "framer-motion";

const GlobeWireframe = dynamic(
  () => import("@/components/three/GlobeWireframe").then((m) => ({ default: m.GlobeWireframe })),
  { ssr: false }
);

const WORDS_LINE1 = ["Your", "Restaurant."];
const WORDS_LINE2 = ["Your", "Profit."];
const WORDS_LINE3 = ["Zero", "Commission."];

function AnimatedWord({ word, delay, accent }: { word: string; delay: number; accent?: boolean }) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      style={{
        display: "inline-block",
        marginRight: "0.3em",
        ...(accent
          ? {
              backgroundImage: "linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }
          : { color: "#0F172A" }),
      }}
    >
      {word}
    </motion.span>
  );
}

function ScrollIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 2.2, duration: 0.8 }}
      className="flex flex-col items-center gap-2"
      style={{ position: "absolute", bottom: "2.5rem", left: "50%", transform: "translateX(-50%)" }}
    >
      <motion.div
        animate={{ scaleY: [0, 1, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        style={{
          width: 1,
          height: 40,
          background: "linear-gradient(to bottom, transparent, #4F46E5)",
          transformOrigin: "top",
        }}
      />
      <span style={{ fontFamily: "var(--font-space)", fontSize: "0.65rem", letterSpacing: "0.2em", color: "#94A3B8", textTransform: "uppercase" }}>
        Scroll
      </span>
    </motion.div>
  );
}

const HERO_STATS = [
  { value: "200+", label: "Restaurants" },
  { value: "$2M+", label: "Commission Saved" },
  { value: "0%", label: "Commission Rate" },
];

export function HeroSection() {
  const shouldReduce = useReducedMotion();
  const baseDelay = shouldReduce ? 0 : 0.3;

  // Mouse parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 40, damping: 18 });
  const springY = useSpring(mouseY, { stiffness: 40, damping: 18 });
  const contentX = useTransform(springX, [-0.5, 0.5], [-10, 10]);
  const contentY = useTransform(springY, [-0.5, 0.5], [-6, 6]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    mouseX.set(e.clientX / window.innerWidth - 0.5);
    mouseY.set(e.clientY / window.innerHeight - 0.5);
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      onMouseMove={handleMouseMove}
      style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#FFFFFF", overflow: "hidden" }}
    >
      {/* R3F Wireframe — reacts to mouse inside the canvas */}
      <div className="absolute inset-0">
        <Suspense fallback={null}>
          <GlobeWireframe />
        </Suspense>
      </div>

      {/* Soft indigo radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 80% 55% at 60% 40%, rgba(79,70,229,0.06) 0%, transparent 65%)" }}
      />

      {/* Floating photo cards — xl+ only, positioned outside centered content */}
      <motion.div
        initial={{ opacity: 0, y: 30, rotate: -6 }}
        animate={{ opacity: 1, y: 0, rotate: -5 }}
        transition={{ delay: 1.8, duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="hidden xl:block absolute pointer-events-none"
        style={{ left: "3%", top: "50%", transform: "translateY(-60%)", zIndex: 5 }}
      >
        <div style={{ width: 160, height: 210, borderRadius: 12, overflow: "hidden", boxShadow: "0 20px 40px rgba(15,23,42,0.14)", border: "3px solid #FFFFFF", position: "relative" }}>
          <Image src="/images/restaurant-interior.jpg" alt="Restaurant interior" fill style={{ objectFit: "cover" }} sizes="160px" />
        </div>
        <div style={{ marginTop: 8, textAlign: "center", fontFamily: "var(--font-space)", fontSize: "0.6rem", color: "#94A3B8", letterSpacing: "0.08em" }}>
          CUSTOM DESIGN
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30, rotate: 6 }}
        animate={{ opacity: 1, y: 0, rotate: 5 }}
        transition={{ delay: 2.0, duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="hidden xl:block absolute pointer-events-none"
        style={{ right: "3%", top: "50%", transform: "translateY(-40%)", zIndex: 5 }}
      >
        <div style={{ width: 175, height: 230, borderRadius: 12, overflow: "hidden", boxShadow: "0 20px 40px rgba(15,23,42,0.14)", border: "3px solid #FFFFFF", position: "relative" }}>
          <Image src="/images/food-plate.jpg" alt="Food" fill style={{ objectFit: "cover" }} sizes="175px" />
        </div>
        <div style={{ marginTop: 8, textAlign: "center", fontFamily: "var(--font-space)", fontSize: "0.6rem", color: "#94A3B8", letterSpacing: "0.08em" }}>
          ZERO COMMISSION
        </div>
      </motion.div>

      {/* Content — mouse parallax layer */}
      <motion.div
        style={{ x: contentX, y: contentY }}
        className="relative z-10 flex flex-col items-center text-center px-6 w-full max-w-5xl mx-auto"
        // no absolute needed — motion.div is in normal flow inside flex container
      >
        <div style={{ paddingTop: "6rem", paddingBottom: "6rem", display: "flex", flexDirection: "column", alignItems: "center" }}>
          {/* Headline */}
          <div className="mb-6">
            <div style={{ fontFamily: "var(--font-jakarta)", fontWeight: 300, fontStyle: "italic", fontSize: "clamp(2.5rem, 8vw, 6.5rem)", lineHeight: 1.05, letterSpacing: "-0.02em" }}>
              {WORDS_LINE1.map((word, i) => <AnimatedWord key={word} word={word} delay={baseDelay + i * 0.1} />)}
            </div>
            <div style={{ fontFamily: "var(--font-jakarta)", fontWeight: 800, fontSize: "clamp(2.5rem, 8vw, 6.5rem)", lineHeight: 1.05, letterSpacing: "-0.03em" }}>
              {WORDS_LINE2.map((word, i) => (
                <AnimatedWord key={word} word={word} delay={baseDelay + (WORDS_LINE1.length + i) * 0.1} accent />
              ))}
            </div>
            <div style={{ fontFamily: "var(--font-jakarta)", fontWeight: 300, fontStyle: "italic", fontSize: "clamp(2rem, 6vw, 5rem)", lineHeight: 1.05, letterSpacing: "-0.02em" }}>
              {WORDS_LINE3.map((word, i) => (
                <AnimatedWord key={word} word={word} delay={baseDelay + (WORDS_LINE1.length + WORDS_LINE2.length + i) * 0.1} />
              ))}
            </div>
          </div>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: baseDelay + 0.9, duration: 0.8 }}
            style={{ fontFamily: "var(--font-inter)", fontSize: "clamp(1rem, 2vw, 1.2rem)", color: "#475569", maxWidth: 560, lineHeight: 1.7, marginBottom: "2rem" }}
          >
            Savorar gives independent restaurants a custom website, direct ordering system, and zero-commission sales — for $79/month.
          </motion.p>

          {/* Math hook pill */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: baseDelay + 1.1, duration: 0.6 }}
            style={{ background: "#EEF2FF", border: "1px solid #C7D2FE", padding: "0.75rem 1.5rem", marginBottom: "2.5rem", maxWidth: 480, borderRadius: 6 }}
          >
            <p style={{ fontFamily: "var(--font-space)", fontSize: "0.8rem", color: "#475569", lineHeight: 1.6 }}>
              Restaurants on Uber Eats pay{" "}
              <span style={{ color: "#4F46E5", fontWeight: 700 }}>$1,500–$3,000/month</span>{" "}
              in commission.{" "}
              <span style={{ color: "#0F172A", fontWeight: 700 }}>Savorar costs $79.</span>
            </p>
          </motion.div>

          {/* CTA Row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: baseDelay + 1.3, duration: 0.6 }}
            className="flex flex-col sm:flex-row items-center gap-4 mb-10"
          >
            <button
              onClick={() => scrollTo("lead-form")}
              className="pulse-glow px-8 py-4 text-base font-bold transition-transform hover:scale-105 rounded-md"
              style={{ background: "#4F46E5", color: "#FFFFFF", fontFamily: "var(--font-space)", letterSpacing: "0.02em" }}
            >
              Get Your Custom Website
            </button>
            <button
              onClick={() => scrollTo("how-it-works")}
              className="px-8 py-4 text-base font-medium rounded-md transition-colors"
              style={{ background: "transparent", color: "#475569", fontFamily: "var(--font-space)", border: "1px solid #E2E8F0" }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#4F46E5"; e.currentTarget.style.color = "#4F46E5"; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#E2E8F0"; e.currentTarget.style.color = "#475569"; }}
            >
              See How It Works
            </button>
          </motion.div>

          {/* Animated stats */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: baseDelay + 1.5, duration: 0.6 }}
            className="flex items-center gap-8 mb-8"
          >
            {HERO_STATS.map((s, i) => (
              <div key={s.label} className="text-center" style={{ minWidth: 80 }}>
                <div style={{ fontFamily: "var(--font-space)", fontSize: "clamp(1.4rem, 3vw, 2rem)", fontWeight: 800, color: "#0F172A", letterSpacing: "-0.02em" }}>
                  {s.value}
                </div>
                <div style={{ fontFamily: "var(--font-inter)", fontSize: "0.72rem", color: "#94A3B8", marginTop: 2 }}>
                  {s.label}
                </div>
                {i < HERO_STATS.length - 1 && (
                  <div style={{ position: "absolute", right: 0, top: "15%", height: "70%", width: 1, background: "#E2E8F0" }} />
                )}
              </div>
            ))}
          </motion.div>

          {/* Trust row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: baseDelay + 1.7, duration: 0.6 }}
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2"
          >
            {["No contracts", "No commission ever", "Setup in 5 days", "Custom design, not a template"].map((item) => (
              <span key={item} style={{ fontFamily: "var(--font-space)", fontSize: "0.75rem", color: "#94A3B8", display: "flex", alignItems: "center", gap: "0.3rem" }}>
                <span style={{ color: "#4F46E5" }}>✓</span> {item}
              </span>
            ))}
          </motion.div>
        </div>
      </motion.div>

      <ScrollIndicator />
    </section>
  );
}
