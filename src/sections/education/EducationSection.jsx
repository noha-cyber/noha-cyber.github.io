import { GeoBg } from "../../utils/helpers";
import { useLang } from "../../i18n/LanguageContext";

const EDUCATION_META = [
    { accent: "#7B9E87" },
    { accent: "#7B9E87" },
];

const CERTS_EXTENDED = [
    { name: "Google Cybersecurity Professional Certificate", org: "Google", year: "2024", icon: "🎓" },
    { name: "Blue Team Junior Analyst (BTJA)", org: "Security Blue Team", year: "2024", icon: "🛡" },
];

export default function EducationSection({ sectionRef }) {
    const { t } = useLang();
    const items = t("education.items") || [];

    return (
        <section ref={sectionRef} className="sec" data-section="Education">
            <GeoBg opacity={1} />
            <div className="wrap">
                <div className="lbl">{t("education.label")}</div>
                <h2 className="h2">{t("education.title")}</h2>

                <div className="record-list" style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 52 }}>
                    {items.map((ed, i) => {
                        const accent = EDUCATION_META[i]?.accent || "#7B9E87";
                        return (
                        <div key={`${ed.degree}-${ed.period}`} className="record-card" style={{ border: `1px solid ${accent}40`, padding: "24px 22px", position: "relative" }}>
                            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(to right, transparent, ${accent}, transparent)` }} />
                            <div className="record-head" style={{ marginBottom: 16 }}>
                                <div className="record-head-main">
                                    <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "var(--fs-card)", color: "var(--heading)", fontWeight: 600, marginBottom: 4, textAlign: "start" }}>{ed.degree}</div>
                                    {ed.focus && (
                                        <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "var(--fs-small)", color: accent, fontStyle: "italic", marginBottom: 6, textAlign: "start" }}>{ed.focus}</div>
                                    )}
                                    <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "var(--fs-ui)", color: accent, letterSpacing: ".08em", textAlign: "start" }}>{ed.institution}</div>
                                </div>
                                <div className="record-head-meta align-end">
                                    <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "var(--fs-label)", color: "var(--muted-4)", letterSpacing: ".08em" }}>{ed.period}</div>
                                </div>
                            </div>
                            <ul className="record-points" style={{ marginTop: 0 }}>
                                {ed.highlights.map((h, j) => (
                                    <li key={j}>
                                        <span style={{ color: accent + "80", fontSize: "var(--fs-micro)", marginTop: 5, flexShrink: 0 }}>◆</span>
                                        <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "var(--fs-body)", color: "var(--muted)", lineHeight: 1.65 }}>{h}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        );
                    })}
                </div>

                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "var(--fs-label)", color: "var(--gold-dim)", letterSpacing: ".2em", marginBottom: 18 }}>{t("education.certs")}</div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 240px), 1fr))", gap: 12 }}>
                    {CERTS_EXTENDED.map((c, i) => (
                        <div key={i} style={{ padding: "16px 20px", border: "1px solid var(--border-strong)", display: "flex", alignItems: "center", gap: 12 }}>
                            <span style={{ fontSize: "clamp(1.25rem, 1.15rem + .25vw, 1.5rem)" }}>{c.icon}</span>
                            <div>
                                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "var(--fs-small)", color: "var(--heading)", lineHeight: 1.4 }}>{c.name}</div>
                                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "var(--fs-micro)", color: "var(--gold-dim)", letterSpacing: ".1em", marginTop: 4 }}>{c.org} · {c.year}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
