interface SectionEyebrowProps {
  children: React.ReactNode;
  light?: boolean;
}

export function SectionEyebrow({ children, light }: SectionEyebrowProps) {
  return (
    <p
      className="text-xs font-semibold tracking-[0.25em] uppercase mb-4"
      style={{ fontFamily: "var(--font-space)", color: light ? "#C7D2FE" : "#4F46E5" }}
    >
      {children}
    </p>
  );
}
