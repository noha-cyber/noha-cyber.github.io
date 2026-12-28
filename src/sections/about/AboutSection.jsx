import { ARABIC_QUOTE } from "../../constants/appConstants";
import { GeoBg } from "../../utils/helpers";
import { useLang } from "../../i18n/LanguageContext";

export default function AboutSection({ sectionRef }) {
    const { t } = useLang();

    return (
        <section ref={sectionRef} className="sec" data-section="About">
            <GeoBg opacity={1} />
            <div className="wrap">
                <div className="lbl">{t("about.label")}</div>
                <h2 className="h2">{t("about.title")}</h2>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))", gap: 40, alignItems: "start" }} className="hero-cols">
                    <div>
                        <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "var(--fs-lead)", lineHeight: 1.85, color: "var(--muted-2)", marginBottom: 22 }}>
                            {t("about.p1")}
                        </p>
                        <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "var(--fs-body)", lineHeight: 1.85, color: "var(--muted)", marginBottom: 22 }}>
                            {t("about.p2")}
                        </p>
                        <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "var(--fs-body)", lineHeight: 1.85, color: "var(--muted-3)", fontStyle: "italic", borderInlineStart: "2px solid var(--gold-soft)", paddingInlineStart: 18 }}>
                            {t("about.p3")}
                        </p>

                    </div>

                    {/* Info panel */}
                    <div style={{ border: "1px solid var(--border-strong)", padding: "30px", position: "relative" }}>
                        <div style={{ position: "absolute", top: -1, left: 20, right: 20, height: 1, background: "linear-gradient(to right, transparent, var(--gold), transparent)" }} />
                        <div style={{ fontFamily: "'Amiri', serif", fontSize: "var(--fs-lead)", color: "var(--arabic)", direction: "rtl", textAlign: "right", marginBottom: 6, lineHeight: 1.9 }}>{ARABIC_QUOTE}</div>
                        <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "var(--fs-small)", fontStyle: "italic", color: "var(--quote)", textAlign: "end", marginBottom: 26 }}><a href={t("about.quoteUrl")} target="_blank" rel="noopener noreferrer" className="cite-link">{t("about.quoteCite")} ↗</a></div>
                        <div style={{ borderTop: "1px solid var(--border)", paddingTop: 22 }}>
                            {[
                                ["role", t("about.keys.role"), t("about.vals.role")],
                                ["stack", t("about.keys.stack"), t("about.vals.stack")],
                                ["security", t("about.keys.security"), t("about.vals.security")],
                                ["interests", t("about.keys.interests"), t("about.vals.interests")],
                                ["github", t("about.keys.github"), t("about.vals.github")],
                            ].map(([id, k, v]) => (
                                <div key={id} style={{ display: "flex", justifyContent: "space-between", gap: 12, marginBottom: 13, borderBottom: "1px solid var(--border)", paddingBottom: 13 }}>
                                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "var(--fs-label)", color: "var(--gold-dim)", letterSpacing: ".12em" }}>{k}</span>
                                    <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "var(--fs-small)", color: "var(--muted-2)", textAlign: "end" }}>{v}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
