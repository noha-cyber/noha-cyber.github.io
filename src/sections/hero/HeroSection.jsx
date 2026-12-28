import { GeoBg, Typer } from "../../utils/helpers";
import { useLang } from "../../i18n/LanguageContext";

export default function HeroSection({ scrollTo, sectionRef }) {
    const { t, lang } = useLang();

    return (
        <section ref={sectionRef} data-section="Home" style={{ minHeight: "100vh", display: "flex", alignItems: "center", position: "relative", overflow: "hidden" }}>
            <GeoBg opacity={1} />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(transparent 50%, var(--scan) 50%)", backgroundSize: "100% 4px", pointerEvents: "none", opacity: .4 }} />

            <div className="wrap hero-inner">
                <div className="hero-layout">
                    <div style={{ animation: "up .8s ease both" }}>
                        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "var(--fs-label)", color: "var(--gold)", letterSpacing: ".18em", marginBottom: 16, display: "flex", alignItems: "center", gap: 12 }}>
                            <span style={{ width: 36, height: 1, background: "var(--gold)", display: "inline-block", flexShrink: 0 }} />
                            <Typer key={lang} text={t("hero.typer")} delay={300} />
                        </div>

                        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "var(--fs-h1)", lineHeight: 1.08, color: "var(--heading)", fontWeight: 400, marginBottom: 0 }}>
                            {t("hero.first")}<br /><span style={{ fontStyle: "italic", color: "var(--gold)" }}>{t("hero.last")}</span>
                        </h1>
                    </div>
                </div>

                <div className="hero-pills" style={{ animation: "up .8s ease .2s both" }}>
                    {["mobile", "web", "soc"].map((id) => (
                        <span key={id} className="hero-role" tabIndex={0}>
                            <svg className="hero-role-hex" viewBox="0 0 20 22" width="14" height="15" aria-hidden="true">
                                <polygon points="10,1.2 18.5,6.2 18.5,15.8 10,20.8 1.5,15.8 1.5,6.2" fill="none" stroke="currentColor" strokeWidth="1.5" />
                            </svg>
                            {t(`hero.pills.${id}`)}
                        </span>
                    ))}
                </div>

                <p className="hero-lead" style={{ animation: "up .8s ease .35s both" }}>
                    {t("hero.lead")}
                </p>

                <div className="hero-actions" style={{ animation: "up .8s ease .5s both" }}>
                    <button type="button" className="btn" onClick={() => scrollTo("Projects")}>{t("hero.viewProjects")}</button>
                    <button type="button" className="btn btn-dim" onClick={() => scrollTo("Contact")}>{t("hero.getInTouch")}</button>
                    <a href={`${process.env.PUBLIC_URL}/Noha_Ali_CV.pdf`} target="_blank" rel="noopener noreferrer" className="btn btn-dim">{t("hero.viewCv")}</a>
                    <a href="https://github.com/N-r0bin/" target="_blank" rel="noopener noreferrer" className="btn btn-dim btn-icon" aria-label="GitHub" title="GitHub">
                        <svg viewBox="0 0 16 16" width="20" height="20" fill="currentColor" aria-hidden="true">
                            <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
                        </svg>
                    </a>
                </div>
            </div>
        </section>
    );
}
