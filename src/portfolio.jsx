import { useState, useEffect, useRef } from "react";
import HeroSection from "./sections/hero/HeroSection";
import SkillsSection from "./sections/skills/SkillsSection";
import ExperienceSection from "./sections/experience/ExperienceSection";
import EducationSection from "./sections/education/EducationSection";
import ProjectsSection from "./sections/projects/ProjectsSection";
import BlogSection from "./sections/blog/BlogSection";
import AboutSection from "./sections/about/AboutSection";
import ContactSection from "./sections/contact/ContactSection";
import BeeCursor from "./components/beeCursor";
import LanguageSelect from "./components/languageSelect";
import { useLang } from "./i18n/LanguageContext";
import { NAV_IDS } from "./i18n/copy";

// will set it to true once blog section posst ready, and add "Blog" back to NAV_IDS in i18n/copy.js for the menu link.
const SHOW_BLOG = false;

/* ─── MAIN ───────────────────────────────────────────────── */
export default function Portfolio() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem("theme") === "light" ? "light" : "dark"; }
    catch { return "dark"; }
  });
  const { t, lang } = useLang();
  const [activeSection, setActiveSection] = useState("Home");
  const refs = useRef({});

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try { localStorage.setItem("theme", theme); } catch { /* ignore */ }
  }, [theme]);

  useEffect(() => {
    const nodes = [...document.querySelectorAll("[data-section]")];
    const fn = () => {
      setScrolled(window.scrollY > 40);
      // Active section: the last one whose top has passed 35% of the screen height.
      const line = window.innerHeight * 0.35;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const current = atBottom
        ? nodes[nodes.length - 1]
        : nodes.filter((n) => n.getBoundingClientRect().top <= line).pop();
      if (current) setActiveSection(current.getAttribute("data-section"));
    };
    fn();
    window.addEventListener("scroll", fn, { passive: true });
    window.addEventListener("resize", fn);
    return () => {
      window.removeEventListener("scroll", fn);
      window.removeEventListener("resize", fn);
    };
  }, []);

  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [lang]);

  const scrollTo = (s) => {
    setMenuOpen(false);
    refs.current[s]?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  /* ─── STYLES ─── */
  const css = `
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600&family=JetBrains+Mono:wght@300;400;500&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,400;1,600&family=Amiri:wght@400;700&display=swap');
    *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
    html{scroll-behavior:smooth;scroll-padding-top:88px;font-size:clamp(16.5px,calc(.3vw + 16px),19px);-webkit-text-size-adjust:100%;text-size-adjust:100%}
    :root{
      --fs-micro:clamp(.78rem,.74rem + .2vw,.9rem);
      --fs-label:clamp(.84rem,.78rem + .26vw,.96rem);
      --fs-ui:clamp(.9rem,.84rem + .28vw,1.04rem);
      --fs-small:clamp(1.04rem,.98rem + .28vw,1.16rem);
      --fs-body:clamp(1.12rem,1.04rem + .36vw,1.28rem);
      --fs-lead:clamp(1.18rem,1.08rem + .4vw,1.36rem);
      --fs-card:clamp(1.16rem,1.06rem + .32vw,1.34rem);
      --fs-h2:clamp(1.7rem,1.25rem + 1.6vw,2.55rem);
      --fs-h1:clamp(2.1rem,1rem + 4vw,3.55rem);
    }
    body{background:var(--bg);color:var(--text);font-family:'Cormorant Garamond',serif;overflow-x:hidden;font-size:var(--fs-body);line-height:1.7}
    ::-webkit-scrollbar{width:3px}
    ::-webkit-scrollbar-track{background:var(--bg)}
    ::-webkit-scrollbar-thumb{background:var(--gold-soft)}
    @keyframes blink{0%,100%{opacity:1}50%{opacity:0}}
    @keyframes up{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
    @keyframes fadein{from{opacity:0}to{opacity:1}}
    @keyframes pulse{0%,100%{opacity:.5}50%{opacity:1}}
    .sec{padding:clamp(56px,7vw,88px) 0;position:relative;scroll-margin-top:88px;overflow:hidden}
    .wrap{max-width:1100px;margin:0 auto;padding:0 clamp(16px,4vw,40px);text-align:start}
    .lbl{font-family:'JetBrains Mono',monospace;font-size:var(--fs-label);letter-spacing:.22em;color:var(--gold);text-transform:uppercase;margin-bottom:10px}
    .h2{font-family:'Playfair Display',serif;font-size:var(--fs-h2);color:var(--heading);margin-bottom:clamp(24px,4vw,44px);font-weight:400;line-height:1.22}
    .grid2{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));gap:18px}
    .grid3{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,240px),1fr));gap:18px}
    hr.orn{border:none;border-top:1px solid var(--border);position:relative}
    hr.orn::after{content:'◆';position:absolute;left:50%;transform:translateX(-50%) translateY(-50%);color:var(--gold);font-size:var(--fs-micro);background:var(--bg);padding:0 10px}
    .hero-inner{padding-top:clamp(96px,11vw,120px);padding-bottom:clamp(28px,5vw,64px)}
    .hero-layout{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:end;gap:clamp(16px,3vw,40px);margin-bottom:clamp(18px,2.4vw,26px)}
    .hero-pills{display:flex;flex-wrap:nowrap;align-items:center;gap:clamp(2px,.55vw,8px);margin-bottom:clamp(18px,2.5vw,28px);max-width:100%;overflow-x:auto;overscroll-behavior-x:contain;-webkit-overflow-scrolling:touch;scrollbar-width:none;-ms-overflow-style:none}
    .hero-pills::-webkit-scrollbar{width:0;height:0;display:none}
    .hero-lead{font-family:'Cormorant Garamond',serif;font-size:var(--fs-lead);line-height:1.7;color:var(--muted-2);max-width:640px;margin:0 0 32px;font-style:italic}
    .hero-actions{display:flex;gap:10px;flex-wrap:wrap;align-items:center}
    .hero-actions .btn,.desk-form .btn{--hex:polygon(16px 0,calc(100% - 16px) 0,100% 50%,calc(100% - 16px) 100%,16px 100%,0 50%);position:relative;isolation:isolate;border:none;background:transparent;padding:12px clamp(22px,2.5vw,32px);min-height:46px;white-space:nowrap}
    .hero-actions .btn::before,.desk-form .btn::before{content:"";position:absolute;inset:0;z-index:-2;background:var(--gold);clip-path:var(--hex);transition:background .3s}
    .hero-actions .btn::after,.desk-form .btn::after{content:"";position:absolute;inset:1.6px 2px;z-index:-1;background:var(--bg);clip-path:var(--hex);transition:background .3s}
    .hero-actions .btn:hover,.hero-actions .btn:focus-visible,.desk-form .btn:hover,.desk-form .btn:focus-visible{color:var(--on-honey);background:transparent}
    .hero-actions .btn:hover::before,.hero-actions .btn:focus-visible::before,.desk-form .btn:hover::before,.desk-form .btn:focus-visible::before{background:linear-gradient(165deg,var(--honey-hi),var(--honey-lo))}
    .hero-actions .btn:hover::after,.hero-actions .btn:focus-visible::after,.desk-form .btn:hover::after,.desk-form .btn:focus-visible::after{background:linear-gradient(165deg,var(--honey-hi) 0%,var(--honey) 48%,var(--honey-lo) 100%)}
    .desk-form .btn:disabled{opacity:.55;cursor:not-allowed}
    .hero-actions .btn-dim{color:var(--muted)}
    .desk-panel{max-width:640px;margin:0 auto;padding:clamp(24px,4vw,40px) clamp(18px,3vw,36px);border:1px solid var(--border-strong);position:relative;text-align:center}
    .desk-panel::before{content:"";position:absolute;top:0;left:20px;right:20px;height:1px;background:linear-gradient(to right,transparent,var(--gold),transparent)}
    .desk-kicker{font-family:'Playfair Display',serif;font-size:var(--fs-card);color:var(--heading);margin-bottom:8px}
    .desk-note{font-family:'Cormorant Garamond',serif;font-size:var(--fs-small);color:var(--muted);font-style:italic;margin-bottom:6px}
    .desk-form{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;align-items:center;margin:20px 0 8px}
    .desk-input{flex:1 1 240px;min-width:min(100%,220px);min-height:46px;padding:10px 16px;background:transparent;border:1px solid var(--gold-soft);color:var(--heading);font-family:'Cormorant Garamond',serif;font-size:var(--fs-body)}
    .desk-input:focus{border-color:var(--gold);outline:none}
    .desk-input:disabled{opacity:.7}
    .desk-honeypot{position:absolute;left:-9999px;height:0;width:0;overflow:hidden}
    .desk-status{flex:1 0 100%;margin:4px 0 0;font-family:'Cormorant Garamond',serif;font-size:var(--fs-small);color:var(--gold);font-style:italic}
    .desk-status.is-error{color:#c47a6a}
    .desk-or{display:flex;align-items:center;gap:12px;margin:18px 0 16px;font-family:'JetBrains Mono',monospace;font-size:var(--fs-micro);letter-spacing:.16em;color:var(--gold-dim)}
    .desk-or::before,.desk-or::after{content:"";flex:1;height:1px;background:var(--border-strong)}
    .sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
    .hero-actions .btn-dim::before{background:var(--gold-soft)}
    .hero-actions .btn-dim:hover,.hero-actions .btn-dim:focus-visible{color:var(--on-honey);background:transparent}
    .hero-role{position:relative;display:inline-flex;align-items:center;gap:clamp(5px,.5vw,8px);min-height:40px;padding:7px clamp(8px,.9vw,14px);font-family:'JetBrains Mono',monospace;font-size:clamp(.8rem,.68rem + .45vw,1.02rem);letter-spacing:.04em;color:var(--bee);background:transparent;border:none;cursor:default;isolation:isolate;white-space:nowrap;flex:0 0 auto;transition:color .28s ease}
    .hero-role::before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(165deg,var(--honey-hi) 0%,var(--honey) 48%,var(--honey-lo) 100%);clip-path:polygon(12px 0,calc(100% - 12px) 0,100% 50%,calc(100% - 12px) 100%,12px 100%,0 50%);opacity:0;transform:scale(.96);transition:opacity .28s ease,transform .28s ease;box-shadow:inset 0 1px 0 rgba(255,255,255,.28)}
    .hero-role:hover,.hero-role:focus,.hero-role:focus-visible{color:var(--on-honey);outline:none}
    .hero-role:hover::before,.hero-role:focus::before,.hero-role:focus-visible::before{opacity:1;transform:scale(1)}
    .hero-role-hex{flex-shrink:0;display:block}
    .hero-quote{text-align:end;max-width:268px;padding-bottom:4px}
    .quote-rule{width:56px;height:1px;background:linear-gradient(to left, var(--gold), transparent);margin-inline-start:auto;margin-bottom:8px}
    .top-nav{padding:10px clamp(16px,4vw,40px);position:relative}
    .nav-brand{display:flex;align-items:center;gap:12px;cursor:pointer;flex-shrink:0;min-height:44px;background:none;border:none;padding:0;color:inherit}
    .nav-tools{display:flex;align-items:center;gap:6px;margin-inline-start:auto;flex-shrink:0}
    .nav-links{display:flex;gap:clamp(8px,1.5vw,18px);flex-wrap:wrap;justify-content:flex-end;align-items:center;flex:1 1 240px;min-width:0}
    .nav-item{font-family:'JetBrains Mono',monospace;font-size:var(--fs-label);letter-spacing:.1em;text-transform:uppercase;color:var(--muted);cursor:pointer;padding:8px 6px;min-height:40px;display:inline-flex;align-items:center;transition:color .3s;text-decoration:none;line-height:1.3;background:none;border:none}
    .nav-item:hover,.nav-item.is-active{color:var(--gold)}
    .nav-hex{--hex:polygon(50% 0,100% 25%,100% 75%,50% 100%,0 75%,0 25%);position:relative;isolation:isolate;display:inline-flex;align-items:center;justify-content:center;width:46px;height:52px;min-width:46px;min-height:52px;padding:0 3px;border:none;background:transparent;color:var(--gold);cursor:pointer;font-family:'JetBrains Mono',monospace;font-size:var(--fs-micro);letter-spacing:.08em;line-height:1.15;text-align:center}
    .nav-hex::before{content:"";position:absolute;inset:0;z-index:-2;background:var(--gold-soft);clip-path:var(--hex);transition:background .3s}
    .nav-hex::after{content:"";position:absolute;inset:1.35px;z-index:-1;background:var(--bg);clip-path:var(--hex);transition:background .3s}
    .nav-hex:hover,.nav-hex:focus-visible,.lang-toggle[aria-expanded="true"]{color:var(--on-honey);outline:none}
    .nav-hex:hover::before,.nav-hex:focus-visible::before,.lang-toggle[aria-expanded="true"]::before{background:linear-gradient(165deg,var(--honey-hi),var(--honey-lo))}
    .nav-hex:hover::after,.nav-hex:focus-visible::after,.lang-toggle[aria-expanded="true"]::after{background:linear-gradient(165deg,var(--honey-hi) 0%,var(--honey) 48%,var(--honey-lo) 100%)}
    .theme-toggle:not(.lang-toggle){--hex:polygon(13px 0,calc(100% - 13px) 0,100% 50%,calc(100% - 13px) 100%,13px 100%,0 50%);width:auto;height:42px;min-width:4.6em;min-height:42px;padding:0 18px;font-size:var(--fs-label);letter-spacing:.1em}
    .nav-toggle{--hex:polygon(12px 0,calc(100% - 12px) 0,100% 50%,calc(100% - 12px) 100%,12px 100%,0 50%);width:auto;height:42px;min-width:3.8em;min-height:42px;padding:0 16px;font-size:var(--fs-label);letter-spacing:.08em}
    .nav-toggle{display:none}
    .lang-select{position:relative}
    .lang-menu{position:absolute;top:calc(100% + 8px);inset-inline-end:-8px;min-width:158px;margin:0;padding:8px;list-style:none;background:var(--bg-menu);border:1px solid var(--gold-soft);z-index:230;box-shadow:0 18px 36px rgba(0,0,0,.2)}
    .lang-menu::before{content:"";position:absolute;top:-5px;inset-inline-end:22px;width:9px;height:9px;background:var(--bg-menu);border-top:1px solid var(--gold-soft);border-inline-start:1px solid var(--gold-soft);transform:rotate(45deg)}
    .lang-opt{width:100%;display:flex;align-items:center;gap:10px;background:none;border:none;color:var(--muted);cursor:pointer;padding:8px 10px;min-height:40px;font-family:'Cormorant Garamond',serif;font-size:var(--fs-small);text-align:start;position:relative}
    .lang-opt:hover,.lang-opt.is-active{color:var(--gold)}
    .lang-opt.is-active{color:var(--gold)}
    .lang-code{font-family:'JetBrains Mono',monospace;font-size:var(--fs-micro);letter-spacing:.08em;min-width:1.6em}
    .btn{background:transparent;border:1px solid var(--gold);color:var(--gold);font-family:'JetBrains Mono',monospace;font-size:var(--fs-ui);letter-spacing:.1em;text-transform:uppercase;padding:11px 20px;min-height:44px;cursor:pointer;transition:all .3s;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;line-height:1.3}
    .btn:hover{background:var(--gold);color:var(--on-gold)}
    .btn-dim{border-color:var(--gold-soft);color:var(--muted)}
    .btn-dim:hover{background:var(--gold);color:var(--on-gold)}
    .filter-btn{font-family:'JetBrains Mono',monospace;font-size:var(--fs-label);letter-spacing:.1em;padding:8px 16px;min-height:40px;cursor:pointer;transition:all .3s;text-transform:uppercase;background:transparent}
    .tag{font-family:'JetBrains Mono',monospace;font-size:var(--fs-micro);padding:3px 8px;border:1px solid var(--border);color:var(--muted);letter-spacing:.06em}
    .sec-lead{font-family:'Cormorant Garamond',serif;font-size:var(--fs-lead);color:var(--muted);max-width:560px;margin:0 0 36px;font-style:italic;line-height:1.75}
    .sec-lead-center{margin:0 auto 36px;text-align:center;max-width:640px}
    .record-card,.record-list{text-align:start;width:100%}
    .record-head{display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:12px;text-align:start;width:100%}
    .record-head-main{flex:1 1 220px;min-width:0;text-align:start}
    .record-head-meta{flex:0 1 auto;display:flex;align-items:center;gap:12px;flex-wrap:wrap;text-align:start}
    .record-points{list-style:none;margin:18px 0 0;padding:0;width:100%;display:flex;flex-direction:column;align-items:stretch;gap:10px;text-align:start}
    .record-points li{display:flex;gap:12px;align-items:flex-start;width:100%;text-align:start;padding:0;margin:0}
    .record-points li span{text-align:start}
    .project-card{display:flex;flex-direction:column;text-decoration:none;color:inherit;text-align:start;height:100%;cursor:pointer}
    .project-card:hover .project-view{opacity:1}
    .bee-cursor{position:fixed;top:0;left:0;z-index:400;pointer-events:none;opacity:0;will-change:transform}
    html[lang="ar"] .nav-item,html[lang="ar"] .btn,html[lang="ar"] .filter-btn,html[lang="ar"] .theme-toggle,html[lang="ar"] .lbl,html[lang="ar"] .project-domain{text-transform:none;letter-spacing:.04em}
    html[lang="ar"] .hero-role{white-space:nowrap;letter-spacing:.02em}
    html[lang="ar"] .brand-title{font-family:'Amiri','Playfair Display',serif;letter-spacing:.02em}
    html[dir="rtl"] .nav-links{justify-content:flex-start}
    html[dir="rtl"] .quote-rule{margin-inline-start:0;margin-inline-end:auto;transform:scaleX(-1)}
    :focus-visible{outline:2px solid var(--gold);outline-offset:3px}
    @media(min-width:1220px) and (max-width:1439px){.nav-links{gap:4px;flex-wrap:nowrap}.nav-item{letter-spacing:.03em;padding:8px 5px;white-space:nowrap}}
    @media(max-width:1219px){
      .nav-toggle{display:inline-flex}
      .nav-links{display:none;position:absolute;top:100%;left:0;right:0;flex-direction:column;align-items:stretch;justify-content:flex-start;gap:4px;background:var(--bg-menu);padding:12px 16px 16px;border-bottom:1px solid var(--border);box-shadow:0 12px 28px rgba(0,0,0,.18)}
      .nav-links.open{display:flex}
      .nav-item{width:100%;justify-content:flex-start}
    }
    @media(max-width:1100px){
      .hero-inner{width:100%;min-width:0}
      .hero-pills{flex-wrap:wrap}
      .hero-layout{grid-template-columns:1fr}
      .hero-quote{text-align:start;max-width:none;margin-top:8px}
      .quote-rule{margin-inline-start:0}
    }
    @media(min-width:640px){.record-head-meta.align-end{margin-inline-start:auto;text-align:end;flex-direction:column;align-items:flex-end;gap:4px}}
    @media(max-width:768px){.sec{padding:48px 0}.hero-cols{flex-direction:column!important;gap:28px!important;grid-template-columns:1fr!important}.record-head-meta{width:100%}.hero-role{padding:6px 8px;gap:4px;font-size:clamp(.72rem,2.7vw,.9rem);min-height:36px}:root{--fs-h1:clamp(2.05rem,1.05rem + 5vw,2.7rem);--fs-h2:clamp(1.55rem,1.15rem + 2.2vw,2.1rem)}}
    @media(max-width:520px){.top-nav{gap:8px!important}.nav-brand{gap:8px}.brand-subtitle{display:none}.nav-tools{gap:4px}.theme-toggle:not(.lang-toggle),.nav-toggle{min-width:0;padding:0 11px}}
    @media(max-width:350px){.brand-title{display:none}}
    @media(max-width:480px){.nav-item{letter-spacing:.08em}.hero-inner{padding-top:104px}.hero-role{letter-spacing:.03em}.hero-actions .btn,.desk-form .btn{padding:11px 22px;--hex:polygon(12px 0,calc(100% - 12px) 0,100% 50%,calc(100% - 12px) 100%,12px 100%,0 50%)}.desk-form .btn{flex:1 1 100%}:root{--fs-h1:clamp(2rem,9vw,2.35rem)}}
    @media(prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}html{scroll-behavior:auto}.bee-cursor{display:none!important}}
  `;

  return (
    <div style={{ background: "var(--bg)", color: "var(--text)", minHeight: "100vh", textAlign: "start" }}>
      <style>{css}</style>
      <BeeCursor />

      {/* ══ NAV ══════════════════════════════════════════════ */}
      <nav className="top-nav" style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 200,
        background: scrolled || menuOpen ? "var(--bg-nav)" : "transparent",
        backdropFilter: scrolled || menuOpen ? "blur(14px)" : "none",
        borderBottom: scrolled || menuOpen ? "1px solid var(--border)" : "none",
        transition: "all .4s",
        display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16,
      }}>
        <button type="button" className="nav-brand" onClick={() => scrollTo("Home")} aria-label={t("ui.homeAria")}>
          <svg viewBox="0 0 38 38" width="36" height="36" aria-hidden="true">
            <polygon points="19,2 35,11 35,27 19,36 3,27 3,11" fill="none" stroke="var(--gold)" strokeWidth="1.2" />
            <polygon points="19,8 29,14 29,24 19,30 9,24 9,14" fill="none" stroke="var(--gold-soft)" strokeWidth=".7" />
            <text x="19" y="23" textAnchor="middle" fill="var(--gold)" fontSize="11" fontFamily="Playfair Display" fontWeight="700">N</text>
          </svg>
          <div style={{ textAlign: "start" }}>
            <div className="brand-title" style={{ fontFamily: "'Playfair Display', serif", fontSize: "var(--fs-small)", color: "var(--heading)", letterSpacing: ".04em" }}>{t("brand.title")}</div>
            <div className="brand-subtitle" style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "var(--fs-micro)", color: "var(--gold-dim)", letterSpacing: ".14em" }}>{t("brand.subtitle")}</div>
          </div>
        </button>
        <div id="site-nav" className={`nav-links${menuOpen ? " open" : ""}`}>
          {NAV_IDS.map(n => (
            <button
              type="button"
              key={n}
              className={`nav-item${activeSection === n ? " is-active" : ""}`}
              onClick={() => scrollTo(n)}
            >
              {t(`nav.${n}`)}
            </button>
          ))}
        </div>
        <div className="nav-tools">
          <LanguageSelect />
          <button
            type="button"
            className="theme-toggle nav-hex"
            aria-label={theme === "dark" ? t("ui.themeToLight") : t("ui.themeToDark")}
            onClick={() => setTheme((tMode) => tMode === "dark" ? "light" : "dark")}
          >
            {theme === "dark" ? t("ui.light") : t("ui.dark")}
          </button>
          <button
            type="button"
            className="nav-toggle nav-hex"
            aria-expanded={menuOpen}
            aria-controls="site-nav"
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? t("ui.close") : t("ui.menu")}
          </button>
        </div>
      </nav>

      {/* ══ HERO ════════════════════════════════════════════ */}
      <HeroSection
        scrollTo={scrollTo}
        sectionRef={el => refs.current["Home"] = el}
      />

      <hr className="orn" />

      {/* ══ SKILLS ══════════════════════════════════════════ */}
      <SkillsSection sectionRef={el => refs.current["Skills"] = el} />

      <hr className="orn" />
      <ExperienceSection sectionRef={el => refs.current["Experience"] = el} />
      <hr className="orn" />
      <EducationSection sectionRef={el => refs.current["Education"] = el} />

      {/* ══ PROJECTS ════════════════════════════════════════ */}
      <ProjectsSection sectionRef={el => refs.current["Projects"] = el} />

      <hr className="orn" />

      {/* ══ BLOG ════════════════════════════════════════════ */}
      {SHOW_BLOG && (<>
        <BlogSection sectionRef={el => refs.current["Blog"] = el} />

        <hr className="orn" />
      </>)}

      {/* ══ ABOUT ═══════════════════════════════════════════ */}
      <AboutSection sectionRef={el => refs.current["About"] = el} />

      <hr className="orn" />

      {/* ══ CONTACT ═════════════════════════════════════════ */}
      <ContactSection sectionRef={el => refs.current["Contact"] = el} />
    </div>
  );
}
