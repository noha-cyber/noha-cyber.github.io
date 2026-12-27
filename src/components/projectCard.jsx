import { useState } from "react";

export default function ProjectCard({ project, index, viewLabel, openAria }) {
  const [hov, setHov] = useState(false);
  const hasLink = Boolean(project.link);
  const Card = hasLink ? "a" : "div";
  const linkProps = hasLink
    ? { href: project.link, target: "_blank", rel: "noopener noreferrer", "aria-label": openAria }
    : {};
  return (
    <Card
      {...linkProps}
      className="project-card"
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        border: `1px solid ${hov ? project.accent + "80" : "var(--border)"}`,
        padding: "26px 22px", transition: "all .4s",
        background: hov ? `${project.accent}08` : "transparent",
        position: "relative", animation: `up .55s ease ${index * .1}s both`,
        ...(hasLink ? {} : { cursor: "default" }),
      }}
    >
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: hov ? `linear-gradient(to right, transparent, ${project.accent}, transparent)` : "transparent", transition: "background .4s" }} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
        <span style={{ fontSize: "clamp(1.25rem, 1.15rem + .25vw, 1.5rem)" }}>{project.icon}</span>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "flex-end", gap: 6 }}>
          {project.domainLabels.map(label => (
        <span key={label} className="project-domain" style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "var(--fs-micro)", padding: "3px 8px", border: `1px solid ${project.accent}40`, color: project.accent, letterSpacing: ".1em", textTransform: "uppercase" }}>
          {label}
        </span>
          ))}
        </div>
      </div>
      <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "var(--fs-card)", color: "var(--heading)", marginBottom: 10, fontWeight: 600, textAlign: "start" }}>{project.title}</div>
      <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "var(--fs-body)", color: "var(--muted)", lineHeight: 1.7, marginBottom: 18, textAlign: "start", flex: 1 }}>{project.desc}</p>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10, marginTop: "auto" }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
          {project.tags.map(t => <span key={t} className="tag">{t}</span>)}
        </div>
        <span className="project-view" style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "var(--fs-label)", color: project.accent, letterSpacing: ".1em" }}>
          {viewLabel}
        </span>
      </div>
    </Card>
  );
}
