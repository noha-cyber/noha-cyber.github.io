import DomainCard from "../../components/domainCard";
import { SKILL_DOMAINS } from "../../constants/appConstants";
import { GeoBg } from "../../utils/helpers";
import { useLang } from "../../i18n/LanguageContext";

export default function SkillsSection({ sectionRef }) {
    const { t } = useLang();

    return (
        <section ref={sectionRef} className="sec" data-section="Skills">
            <GeoBg opacity={1} />
            <div className="wrap">
                <div className="lbl">{t("skills.label")}</div>
                <h2 className="h2">{t("skills.title")}</h2>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))", gap: 18 }}>
                    {SKILL_DOMAINS.map((d, i) => (
                        <DomainCard
                            key={d.id}
                            domain={{ ...d, label: t(`skills.domains.${d.id}.label`), tagline: t(`skills.domains.${d.id}.tagline`) }}
                            index={i}
                        />
                    ))}
                </div>

                {/* Tech strip */}
                <div style={{ marginTop: 48, padding: "20px 28px", border: "1px solid var(--border)", display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "var(--fs-ui)", color: "var(--gold-dim)", letterSpacing: ".2em", marginRight: 8 }}>{t("skills.languages")}</span>
                    {["Dart", "JavaScript", "TypeScript", "Python", "Java", "C", "PHP", "Bash", "SQL", "MATLAB"].map(t => (
                        <span key={t} className="tag">{t} </span>
                    ))}
                </div>

            </div>
        </section>
    );
}
