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
                </div>
            </div>
        </section>
    );
}
