import { useState } from "react";
import ProjectCard from "../../components/projectCard";
import { PROJECTS } from "../../constants/appConstants";
import { GeoBg } from "../../utils/helpers";
import { useLang } from "../../i18n/LanguageContext";

const DOMAIN_ACCENT = { mobile: "#54A0D1", web: "#7B9E87", security: "#C8966B", research: "#C8966B", all: "#C8966B" };

export default function ProjectsSection({ sectionRef }) {
    const { t } = useLang();
    const [projFilter, setProjFilter] = useState("all");
    const filteredProjects = projFilter === "all" ? PROJECTS : PROJECTS.filter(p => p.domain === projFilter || p.alsoIn?.includes(projFilter));

    return (
        <section ref={sectionRef} className="sec" data-section="Projects">
            <GeoBg opacity={1} />
            <div className="wrap">
                <div className="lbl">{t("projects.label")}</div>
                <h2 className="h2">{t("projects.title")}</h2>

                {/* Filter tabs */}
                <div style={{ display: "flex", gap: 8, marginBottom: 40, flexWrap: "wrap" }}>
                    {[
                        { id: "all", label: t("projects.all") },
                        { id: "mobile", label: `📱 ${t("projects.mobile")}` },
                        { id: "web", label: `🌐 ${t("projects.web")}` },
                        { id: "security", label: `🛡 ${t("projects.security")}` },
                        { id: "research", label: `🔬 ${t("projects.research")}` },
                    ].map(f => (
                        <button
                            key={f.id}
                            type="button"
                            className="filter-btn"
                            aria-pressed={projFilter === f.id}
                            onClick={() => setProjFilter(f.id)}
                            style={{
                                border: `1px solid ${projFilter === f.id ? DOMAIN_ACCENT[f.id] : "var(--border-strong)"}`,
                                background: projFilter === f.id ? `${DOMAIN_ACCENT[f.id]}18` : "transparent",
                                color: projFilter === f.id ? DOMAIN_ACCENT[f.id] : "var(--muted)",
                            }}
                        >{f.label}</button>
                    ))}
                </div>

                <div className="grid2" style={{ gap: 18 }}>
                    {filteredProjects.map((p, i) => {
                        const descs = t("projects.items");
                        const desc = descs && typeof descs === "object" && descs[p.title] ? descs[p.title] : p.desc;
                        return (
                        <ProjectCard
                            key={p.title}
                            project={{ ...p, desc, domainLabels: [p.domain, ...(p.alsoIn || [])].map(d => t(`projects.${d}`)) }}
                            index={i}
                            viewLabel={p.link ? t("projects.view") : t(`projects.${p.noteKey || "privateNote"}`)}
                            openAria={t("projects.openAria", { title: p.title })}
                        />
                        );
                    })}
                </div>

                <div style={{ marginTop: 36, textAlign: "center" }}>
                    <a href="https://github.com/N-r0bin/" target="_blank" rel="noopener noreferrer" className="btn btn-dim">{t("projects.viewAll")}</a>
                </div>
            </div>
        </section>
    );
}
