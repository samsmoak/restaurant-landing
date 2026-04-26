"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { NAV_LINKS } from "@/lib/constants";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const { scrollY } = useScroll();
  const bgOpacity = useTransform(scrollY, [0, 80], [0, 1]);
  const borderOpacity = useTransform(scrollY, [0, 80], [0, 1]);

  useEffect(() => {
    const sections = ["hero", "solution", "features", "pricing", "testimonials", "faq", "lead-form"];
    const observers: IntersectionObserver[] = [];

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id); },
        { threshold: 0.3 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    const id = href.replace("#", "");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100 }}>
        <motion.div
          style={{
            background: useTransform(bgOpacity, [0, 1], ["rgba(255,255,255,0)", "rgba(255,255,255,0.95)"]),
            borderBottom: useTransform(borderOpacity, [0, 1], ["1px solid rgba(226,232,240,0)", "1px solid rgba(226,232,240,1)"]),
            backdropFilter: "blur(12px)",
          }}
          className="relative"
        >
          <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
            {/* Logo */}
            <button
              onClick={() => scrollTo("#hero")}
              className="flex items-center gap-1.5"
              aria-label="Savorar home"
            >
              <span style={{ fontFamily: "var(--font-jakarta)", fontSize: "1.5rem", fontWeight: 800, color: "#0F172A", letterSpacing: "-0.03em" }}>
                Savorar
              </span>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#4F46E5", display: "block", marginTop: 2 }} />
            </button>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              {NAV_LINKS.map((link) => {
                const id = link.href.replace("#", "");
                const isActive = activeSection === id || (id === "features" && activeSection === "solution");
                return (
                  <button
                    key={link.href}
                    onClick={() => scrollTo(link.href)}
                    className="relative text-sm transition-colors duration-200"
                    style={{ fontFamily: "var(--font-inter)", color: isActive ? "#4F46E5" : "#64748B", fontWeight: isActive ? 600 : 400 }}
                  >
                    {link.label}
                    {isActive && (
                      <motion.div
                        layoutId="nav-indicator"
                        className="absolute -bottom-1 left-0 right-0 h-px"
                        style={{ background: "#4F46E5" }}
                      />
                    )}
                  </button>
                );
              })}
              <button
                onClick={() => scrollTo("#lead-form")}
                className="px-4 py-2 text-sm font-semibold rounded-md transition-all duration-200"
                style={{ background: "#4F46E5", color: "#FFFFFF", fontFamily: "var(--font-space)", letterSpacing: "0.01em" }}
                onMouseEnter={(e) => { e.currentTarget.style.background = "#4338CA"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "#4F46E5"; }}
              >
                Get Started
              </button>
            </div>

            {/* Mobile hamburger */}
            <button
              className="md:hidden flex flex-col gap-1.5 p-2"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              <motion.span animate={mobileOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }} className="block w-6 h-0.5" style={{ background: "#0F172A" }} />
              <motion.span animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }} className="block w-6 h-0.5" style={{ background: "#0F172A" }} />
              <motion.span animate={mobileOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }} className="block w-6 h-0.5" style={{ background: "#0F172A" }} />
            </button>
          </div>
        </motion.div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 flex flex-col justify-center items-center"
            style={{ background: "#FFFFFF", zIndex: 90 }}
          >
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
              className="flex flex-col items-center gap-8"
            >
              {NAV_LINKS.map((link) => (
                <motion.button
                  key={link.href}
                  variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                  onClick={() => scrollTo(link.href)}
                  style={{ fontFamily: "var(--font-jakarta)", fontSize: "2rem", fontWeight: 700, color: "#0F172A" }}
                >
                  {link.label}
                </motion.button>
              ))}
              <motion.button
                variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                onClick={() => scrollTo("#lead-form")}
                className="px-8 py-3 mt-4 text-lg font-semibold rounded-md"
                style={{ background: "#4F46E5", color: "#FFFFFF", fontFamily: "var(--font-space)" }}
              >
                Get Started
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
