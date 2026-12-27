import { useState } from "react";
import { useLang } from "../i18n/LanguageContext";

const FORMSPREE_ID = process.env.REACT_APP_FORMSPREE_ID || "";
const EMAIL_OK = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function SubscribeForm() {
  const { t, lang } = useLang();
  const [email, setEmail] = useState("");
  const [hp, setHp] = useState("");
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    const value = email.trim();
    if (!EMAIL_OK.test(value)) {
      setStatus("error");
      setMessage(t("blog.invalid"));
      return;
    }
    if (hp) {
      setStatus("success");
      setMessage(t("blog.success"));
      setEmail("");
      return;
    }
    if (!FORMSPREE_ID) {
      setStatus("error");
      setMessage(t("blog.unconfigured"));
      return;
    }

    setStatus("sending");
    setMessage("");
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({
          email: value,
          _subject: "Writing Desk subscriber",
          source: "writing-desk",
          language: lang,
        }),
      });
      if (!res.ok) throw new Error("submit failed");
      setStatus("success");
      setMessage(t("blog.success"));
      setEmail("");
    } catch {
      setStatus("error");
      setMessage(t("blog.error"));
    }
  };

  return (
    <form className="desk-form" onSubmit={onSubmit} noValidate>
      <label className="sr-only" htmlFor="desk-email">{t("blog.emailLabel")}</label>
      <input
        id="desk-email"
        className="desk-input"
        type="email"
        name="email"
        autoComplete="email"
        inputMode="email"
        placeholder={t("blog.emailPlaceholder")}
        value={email}
        onChange={(e) => { setEmail(e.target.value); if (status !== "idle" && status !== "sending") setStatus("idle"); }}
        disabled={status === "sending" || status === "success"}
        aria-invalid={status === "error"}
        aria-describedby={message ? "desk-status" : undefined}
      />
      <input
        className="desk-honeypot"
        tabIndex={-1}
        autoComplete="off"
        value={hp}
        onChange={(e) => setHp(e.target.value)}
        aria-hidden="true"
      />
      <button type="submit" className="btn" disabled={status === "sending" || status === "success"}>
        {status === "sending" ? t("blog.sending") : t("blog.notify")}
      </button>
      {message && (
        <p id="desk-status" className={`desk-status${status === "error" ? " is-error" : ""}`} role={status === "error" ? "alert" : "status"}>
          {message}
        </p>
      )}
    </form>
  );
}
