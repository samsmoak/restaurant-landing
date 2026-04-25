"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [cursorType, setCursorType] = useState<"default" | "hover" | "text">("default");

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const dotX = useSpring(mouseX, { stiffness: 500, damping: 50 });
  const dotY = useSpring(mouseY, { stiffness: 500, damping: 50 });

  const ringX = useSpring(mouseX, { stiffness: 150, damping: 30 });
  const ringY = useSpring(mouseY, { stiffness: 150, damping: 30 });

  useEffect(() => {
    if (typeof window === "undefined") return;
    // Only show on devices with fine pointer (desktop)
    if (!window.matchMedia("(pointer: fine)").matches) return;

    setIsVisible(true);

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleHoverIn = () => setCursorType("hover");
    const handleHoverOut = () => setCursorType("default");
    const handleTextIn = () => setCursorType("text");

    const interactiveEls = document.querySelectorAll(
      "a, button, [role='button'], select"
    );
    const textEls = document.querySelectorAll("input, textarea");

    interactiveEls.forEach((el) => {
      el.addEventListener("mouseenter", handleHoverIn);
      el.addEventListener("mouseleave", handleHoverOut);
    });
    textEls.forEach((el) => {
      el.addEventListener("mouseenter", handleTextIn);
      el.addEventListener("mouseleave", handleHoverOut);
    });

    window.addEventListener("mousemove", handleMove);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      interactiveEls.forEach((el) => {
        el.removeEventListener("mouseenter", handleHoverIn);
        el.removeEventListener("mouseleave", handleHoverOut);
      });
      textEls.forEach((el) => {
        el.removeEventListener("mouseenter", handleTextIn);
        el.removeEventListener("mouseleave", handleHoverOut);
      });
    };
  }, [mouseX, mouseY]);

  if (!isVisible) return null;

  return (
    <>
      {/* Dot */}
      <motion.div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
          width: 6,
          height: 6,
          borderRadius: "50%",
          background: "#FAFAFA",
          zIndex: 99999,
          pointerEvents: "none",
        }}
      />
      {/* Ring */}
      <motion.div
        animate={{
          width: cursorType === "hover" ? 56 : 36,
          height: cursorType === "hover" ? 56 : 36,
          background:
            cursorType === "hover"
              ? "rgba(99,102,241,0.1)"
              : "transparent",
          borderColor: "#6366F1",
          borderRadius: cursorType === "text" ? "2px" : "50%",
          scaleX: cursorType === "text" ? 0.2 : 1,
        }}
        transition={{ type: "spring", stiffness: 200, damping: 30 }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
          border: "1px solid #6366F1",
          zIndex: 99998,
          pointerEvents: "none",
        }}
      />
    </>
  );
}
