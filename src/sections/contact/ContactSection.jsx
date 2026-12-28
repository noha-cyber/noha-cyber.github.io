import Footer from "../../components/footer";
import { EMAIL } from "../../constants/appConstants";
import { GeoBg } from "../../utils/helpers";
import { useLang } from "../../i18n/LanguageContext";

export default function ContactSection({ sectionRef }) {
    const { t } = useLang();

    return (
        <section ref={sectionRef} className="sec" data-section="Contact">
            <GeoBg opacity={1} />
            <div className="wrap" style={{ textAlign: "center" }}>
                <div className="lbl" style={{ textAlign: "center" }}>{t("contact.label")}</div>
                <h2 className="h2" style={{ textAlign: "center" }}>{t("contact.title")}</h2>
                <p className="sec-lead" style={{ margin: "0 auto 36px" }}>
                    {t("contact.lead")}
                </p>

                <div style={{ display: "flex", justifyContent: "center", gap: 14, flexWrap: "wrap", marginBottom: 56 }}>
                    <a href={`mailto:${EMAIL}`} className="btn">{t("contact.email")}</a>
                    <a href="https://www.linkedin.com/in/noha-ali10/" target="_blank" rel="noopener noreferrer" className="btn btn-dim">LinkedIn ↗</a>
                    <a href="https://github.com/N-r0bin/" target="_blank" rel="noopener noreferrer" className="btn btn-dim">GitHub ↗</a>
                </div>

                {/* Domain cards as mini summary */}
                <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", marginBottom: 64 }}>
                    {[
                        { id: "soc", color: "#C8966B", icon: "🛡" },
                        { id: "web", color: "#7B9E87", icon: "🌐" },
                        { id: "mobile", color: "#54A0D1", icon: "📱" },
                    ].map(r => (
                        <div key={r.id} style={{ padding: "10px 20px", border: `1px solid ${r.color}40`, color: r.color, fontFamily: "'JetBrains Mono', monospace", fontSize: "var(--fs-label)", letterSpacing: ".1em" }}>
                            {r.icon} {t("contact.openTo")} {t(`contact.roles.${r.id}`)}
                        </div>
                    ))}

                </div>
            </div>
            <Footer />
        </section>
    );
}
