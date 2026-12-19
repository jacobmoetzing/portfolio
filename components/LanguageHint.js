"use client";

import { useEffect, useState } from "react";

const KEY = "languageHintClosed";

// Offers the German page to visitors whose browser is set to German
export default function LanguageHint({ href }) {
  const [open, setOpen] = useState(false);

  function close() {
    try {
      localStorage.setItem(KEY, "1");
    } catch {}
    setOpen(false);
  }

  useEffect(() => {
    let closed = false;
    try {
      closed = localStorage.getItem(KEY) === "1";
    } catch {}
    setOpen(!closed && navigator.language.toLowerCase().startsWith("de"));

    const languageSwitch = document.querySelector("[data-language-switch]");
    languageSwitch?.addEventListener("click", close);
    return () => languageSwitch?.removeEventListener("click", close);
  }, []);

  if (!open) return null;
  return (
    <aside className="hint" lang="de" aria-label="Sprache">
      <p>
        Diese Seite gibt es auch <a href={href} hrefLang="de" onClick={close}>auf Deutsch</a>.
      </p>
      <button type="button" onClick={close} aria-label="Hinweis schließen">
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
          <path d="M2 2l12 12M14 2L2 14" stroke="currentColor" strokeWidth="2" />
        </svg>
      </button>
    </aside>
  );
}
