import SubscribeForm from "../../components/subscribeForm";
import { GeoBg } from "../../utils/helpers";
import { useLang } from "../../i18n/LanguageContext";

export default function BlogSection({ sectionRef }) {
    const { t } = useLang();

    return (
        <section ref={sectionRef} className="sec" data-section="Blog">
            <GeoBg opacity={1} />
            <div className="wrap">
                <div style={{ textAlign: "center" }}>
                    <div className="lbl">{t("blog.label")}</div>
                    <h2 className="h2">{t("blog.title")}</h2>
                    <p className="sec-lead sec-lead-center">
                        {t("blog.lead")}
                    </p>
                </div>
                <div className="desk-panel">
                    <div className="desk-kicker">{t("blog.subscribeTitle")}</div>
                    <p className="desk-note">{t("blog.subscribeLead")}</p>
                    <SubscribeForm />
                    <div className="desk-or">{t("blog.or")}</div>
                    <div className="hero-actions" style={{ justifyContent: "center" }}>
                        <a href="https://www.linkedin.com/in/noha-ali10/" target="_blank" rel="noopener noreferrer" className="btn">{t("blog.follow")}</a>
                    </div>
                </div>
            </div>
        </section>
    );
}
