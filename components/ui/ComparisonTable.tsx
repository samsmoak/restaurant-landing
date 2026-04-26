"use client";

const ROWS = [
  { label: "Commission", savorar: "0%", uber: "30%", doordash: "25%", isGold: true },
  { label: "Monthly cost", savorar: "$79", uber: "$1,500+", doordash: "$2,000+", isGold: true },
  { label: "Custom website", savorar: "✓", uber: "✗", doordash: "✗" },
  { label: "Your own brand", savorar: "✓", uber: "✗", doordash: "✗" },
  { label: "Direct payments", savorar: "✓", uber: "✗", doordash: "✗" },
  { label: "You own the data", savorar: "✓", uber: "✗", doordash: "✗" },
];

export function ComparisonTable() {
  return (
    <div style={{ overflowX: "auto", borderRadius: 8, border: "1px solid #E2E8F0" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 480 }}>
        <thead>
          <tr>
            <th style={{ padding: "0.75rem 1rem", textAlign: "left", fontFamily: "var(--font-space)", fontSize: "0.75rem", color: "#94A3B8", letterSpacing: "0.1em", textTransform: "uppercase", borderBottom: "1px solid #E2E8F0", background: "#F8FAFC" }} />
            <th style={{ padding: "0.75rem 1.5rem", textAlign: "center", fontFamily: "var(--font-space)", fontSize: "0.85rem", fontWeight: 700, color: "#4F46E5", background: "#EEF2FF", borderBottom: "2px solid #4F46E5" }}>
              Savorar
            </th>
            {["Uber Eats", "DoorDash"].map((name) => (
              <th key={name} style={{ padding: "0.75rem 1rem", textAlign: "center", fontFamily: "var(--font-space)", fontSize: "0.75rem", color: "#94A3B8", letterSpacing: "0.05em", textTransform: "uppercase", borderBottom: "1px solid #E2E8F0", background: "#F8FAFC" }}>
                {name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ROWS.map((row, i) => (
            <tr key={row.label}>
              <td style={{ padding: "0.875rem 1rem", fontFamily: "var(--font-inter)", fontSize: "0.875rem", color: "#475569", borderBottom: i < ROWS.length - 1 ? "1px solid #F1F5F9" : "none" }}>
                {row.label}
              </td>
              <td style={{ padding: "0.875rem 1.5rem", textAlign: "center", fontFamily: "var(--font-space)", fontSize: "0.875rem", fontWeight: 700, color: "#4F46E5", background: "#EEF2FF", borderBottom: i < ROWS.length - 1 ? "1px solid #C7D2FE" : "none" }}>
                {row.savorar}
              </td>
              {[row.uber, row.doordash].map((val, j) => (
                <td key={j} style={{ padding: "0.875rem 1rem", textAlign: "center", fontFamily: "var(--font-space)", fontSize: "0.875rem", color: val === "✗" ? "#EF4444" : "#475569", borderBottom: i < ROWS.length - 1 ? "1px solid #F1F5F9" : "none" }}>
                  {val}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
