import { useEffect, useRef, useState } from "react";
import { useLang } from "../i18n/LanguageContext";

export default function LanguageSelect() {
  const { lang, setLang, t, langs } = useLang();
  const [open, setOpen] = useState(false);
  const boxRef = useRef(null);

  useEffect(() => {
    const onDoc = (e) => {
      if (!boxRef.current?.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const current = langs.find((l) => l.id === lang);

  return (
    <div className="lang-select" ref={boxRef}>
      <button
        type="button"
        className="theme-toggle lang-toggle nav-hex"
        aria-label={t("ui.language")}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {current?.native}
      </button>
      {open && (
        <ul className="lang-menu" role="listbox" aria-label={t("ui.language")}>
          {langs.map((l) => (
            <li key={l.id} role="none">
              <button
                type="button"
                role="option"
                aria-selected={l.id === lang}
                className={`lang-opt${l.id === lang ? " is-active" : ""}`}
                onClick={() => {
                  setLang(l.id);
                  setOpen(false);
                }}
              >
                <span className="lang-code">{l.native}</span>
                <span>{l.name}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
