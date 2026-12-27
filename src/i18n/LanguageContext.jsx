import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { copy, LANGS } from "./copy";

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try {
      const saved = localStorage.getItem("lang");
      if (saved === "ar" || saved === "tr" || saved === "en") return saved;
    } catch { /* ignore */ }
    return "en";
  });

  const meta = LANGS.find((l) => l.id === lang) || LANGS[0];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = meta.dir;
    try { localStorage.setItem("lang", lang); } catch { /* ignore */ }
  }, [lang, meta.dir]);

  const t = useMemo(() => {
    const dict = copy[lang] || copy.en;
    return (path, vars) => {
      const value = path.split(".").reduce((obj, key) => obj?.[key], dict);
      if (typeof value !== "string") return value ?? path;
      if (!vars) return value;
      return Object.entries(vars).reduce((s, [k, v]) => s.replaceAll(`{${k}}`, v), value);
    };
  }, [lang]);

  const setLang = useCallback((next) => {
    if (next === "en" || next === "ar" || next === "tr") setLangState(next);
  }, []);

  const value = useMemo(
    () => ({ lang, setLang, t, dir: meta.dir, isRtl: meta.dir === "rtl", langs: LANGS }),
    [lang, setLang, t, meta.dir]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used within LanguageProvider");
  return ctx;
}
