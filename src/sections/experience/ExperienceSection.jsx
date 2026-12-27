import { useState } from "react";
import { GeoBg } from "../../utils/helpers";
import { useLang } from "../../i18n/LanguageContext";

const EXPERIENCE_META = [
    { accent: "#C8966B" },
    { accent: "#7B9E87", longTerm: true },
    { accent: "#7B9E87" },
    { accent: "#54A0D1" },
];

export default function ExperienceSection({ sectionRef }) {
    const { t } = useLang();
    const [open, setOpen] = useState(0);
    const toggle = (i) => setOpen(open === i ? null : i);
    const items = t("experience.items") || [];

    return (
        <section ref={sectionRef} className="sec" data-section="Experience">
            <GeoBg opacity={1} />
            <div className="wrap">
                <div className="lbl">{t("experience.label")}</div>
                <h2 className="h2">{t("experience.title")}</h2>

                <div className="record-list" style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                    {items.map((exp, i) => {
                        const accent = EXPERIENCE_META[i]?.accent || "#C8966B";
                        const isOpen = open === i;
                        return (
                        <div
                            key={`${exp.role}-${exp.period}`}
                            className="record-card"
                            role="button"
                            tabIndex={0}
                            aria-expanded={isOpen}
                            onClick={() => toggle(i)}
                            onKeyDown={(e) => {
                                if (e.key === "Enter" || e.key === " ") {
                                    e.preventDefault();
                                    toggle(i);
                                }
                            }}
                            style={{
                            border: `1px solid ${isOpen ? accent + "60" : "var(--border)"}`,
                            background: isOpen ? `${accent}08` : "transparent",
                            transition: "all .3s", cursor: "pointer",
                        }}>
                            <div className="record-head" style={{ padding: "18px 20px" }}>
                                <div className="record-head-main" style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
                                    <div
                                        style={{
                                            width: 3,
                                            height: 36,
                                            flexShrink: 0,
                                            background: isOpen ? accent : accent + "40",
                                            transition: "background .3s",
                                        }}
                                    />
                                    <div style={{ textAlign: "start", minWidth: 0 }}>
                                        <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "var(--fs-card)", color: "var(--heading)", fontWeight: 600, textAlign: "start" }}>{exp.role}</div>
                                        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "var(--fs-ui)", color: accent, letterSpacing: ".08em", marginTop: 3, textAlign: "start" }}>{exp.company}</div>
                                    </div>
                                </div>
                                <div className="record-head-meta">
                                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "var(--fs-label)", color: "var(--muted-4)", letterSpacing: ".08em" }}>{exp.period}</span>
                                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "var(--fs-micro)", padding: "3px 8px", border: `1px solid ${accent}40`, color: accent }}>{t(EXPERIENCE_META[i]?.longTerm ? "experience.internshipLong" : "experience.internship")}</span>
                                    <span
                                        aria-hidden="true"
                                        style={{
                                            color: accent,
                                            fontSize: "clamp(1.7rem, 1.5rem + 0.8vw, 2.15rem)",
                                            lineHeight: 1,
                                            minWidth: 40,
                                            minHeight: 40,
                                            display: "inline-flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            flexShrink: 0,
                                            border: `1px solid ${accent}70`,
                                            background: `${accent}18`,
                                            transition: "transform .3s, background .3s",
                                            transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                                        }}
                                    >▾</span>
                                </div>
                            </div>

                            {isOpen && (
                                <div style={{ padding: "0 20px 20px", paddingInlineStart: 39, borderTop: `1px solid ${accent}20`, textAlign: "start" }}>
                                    <ul className="record-points">
                                        {exp.points.map((pt, j) => (
                                            <li key={j}>
                                                <span style={{ color: accent + "80", fontSize: "var(--fs-micro)", marginTop: 5, flexShrink: 0 }}>◆</span>
                                                <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "var(--fs-body)", color: "var(--muted)", lineHeight: 1.65 }}>{pt}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
