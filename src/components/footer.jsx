import { ARABIC_QUOTE, EMAIL } from "../constants/appConstants";
import { GeoBg } from "../utils/helpers";
import { useLang } from "../i18n/LanguageContext";

export default function Footer() {
    const { t } = useLang();
    const year = new Date().getFullYear();

    return (
        <footer style={{
            borderTop: "1px solid var(--border)",
            padding: "clamp(28px, 5vw, 40px) clamp(16px, 4vw, 40px) 32px",
            position: "relative",
            overflow: "hidden",
        }}>
            <GeoBg opacity={1} />
            <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", flexDirection: "column", alignItems: "center", gap: 16, textAlign: "center" }}>

                <div style={{ fontFamily: "'Amiri', serif", fontSize: "var(--fs-small)", color: "var(--arabic)", direction: "rtl" }}>
                    {ARABIC_QUOTE}
                </div>

                <a
                    href={`mailto:${EMAIL}`}
                    dir="ltr"
                    className="footer-link"
                    style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: "var(--fs-label)",
                        color: "var(--muted)",
                        textDecoration: "none",
                        transition: "color .3s",
                        minHeight: 40,
                        display: "inline-flex",
                        alignItems: "center",
                        padding: "6px 8px",
                        userSelect: "text",
                    }}
                    onMouseEnter={e => e.currentTarget.style.color = "var(--gold)"}
                    onMouseLeave={e => e.currentTarget.style.color = "var(--muted)"}
                >
                    {EMAIL}
                </a>

                <div style={{ display: "flex", gap: 16, flexWrap: "wrap", justifyContent: "center" }}>
                    {["LinkedIn", "GitHub"].map((label, i) => (
                        <a
                            key={label}
                            href={i === 0 ? "https://www.linkedin.com/in/noha-ali10/" : "https://github.com/N-r0bin/"}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="footer-link"
                            style={{
                                fontFamily: "'JetBrains Mono', monospace",
                                fontSize: "var(--fs-micro)",
                                letterSpacing: ".12em",
                                color: "var(--muted-4)",
                                textDecoration: "none",
                                transition: "color .3s",
                                minHeight: 40,
                                display: "inline-flex",
                                alignItems: "center",
                                padding: "6px 8px",
                            }}
                            onMouseEnter={e => e.currentTarget.style.color = "var(--gold)"}
                            onMouseLeave={e => e.currentTarget.style.color = "var(--muted-4)"}
                        >
                            {label} ↗
                        </a>
                    ))}
                </div>

                <div style={{ width: 40, height: 1, background: "var(--border-strong)" }} />

                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "max(13.4px, .74rem)", color: "var(--footer)", letterSpacing: ".14em", lineHeight: 1.8 }}>
                    © {year} {t("brand.title")} · {t("footer.rights")}
                    <br />
                    <span style={{ color: "var(--footer-2)" }}>{t("footer.built")}</span>
                </div>

            </div>
        </footer>
    );
}
