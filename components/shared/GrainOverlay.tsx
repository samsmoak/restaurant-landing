"use client";

export function GrainOverlay() {
  return (
    <div
      className="grain"
      aria-hidden="true"
      style={{ pointerEvents: "none", zIndex: 9999 }}
    />
  );
}
