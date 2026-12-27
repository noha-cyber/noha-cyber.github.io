import { useState } from "react";

export default function DomainCard({ domain, index }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        border: `1px solid ${hov ? domain.accent : "var(--border)"}`,
        padding: "28px 24px", transition: "all .4s",
        background: hov ? `${domain.accent}0c` : "transparent",
        position: "relative", animation: `up .6s ease ${index * .12}s both`,
      }}
    >
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: hov ? `linear-gradient(to right, transparent, ${domain.accent}, transparent)` : "transparent", transition: "background .4s" }} />
      <div style={{ position: "absolute", top: 10, insetInlineEnd: 10, width: 18, height: 18, borderTop: `1px solid ${domain.accent}40`, borderInlineEnd: `1px solid ${domain.accent}40` }} />
      <div style={{ fontSize: "clamp(1.35rem, 1.25rem + .25vw, 1.6rem)", marginBottom: 10 }}>{domain.icon}</div>
      <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "var(--fs-card)", color: domain.accent, marginBottom: 6, fontWeight: 600 }}>{domain.label}</div>
      <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "var(--fs-small)", color: "var(--muted-3)", fontStyle: "italic", marginBottom: 18 }}>{domain.tagline}</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
        {domain.skills.map(s => (
          <span key={s} style={{ fontSize: "var(--fs-micro)", padding: "4px 9px", background: `${domain.accent}10`, border: `1px solid ${domain.accent}28`, color: "var(--chip)", fontFamily: "'JetBrains Mono', monospace", letterSpacing: ".06em" }}>{s}</span>
        ))}
      </div>
    </div>
  );
}
