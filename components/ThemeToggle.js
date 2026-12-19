"use client";

import { useSyncExternalStore } from "react";

const listeners = new Set();
const subscribe = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};
const isLight = () => document.documentElement.dataset.theme === "light";

// The next theme is tracked here, because the page only changes once the
// browser has taken its picture of the old theme.
let target = null;

function applyTarget() {
  if (target === "light") document.documentElement.dataset.theme = "light";
  else delete document.documentElement.dataset.theme;
  listeners.forEach((listener) => listener());
}

function toggle() {
  target = (target ?? (isLight() ? "light" : "dark")) === "light" ? "dark" : "light";
  try {
    localStorage.setItem("theme", target);
  } catch {}

  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (calm || !document.startViewTransition) {
    applyTarget();
    return;
  }

  // Wipe upwards along the slant of the hero shape (158.5 up per 325 across)
  const transition = document.startViewTransition(applyTarget);
  transition.ready
    .then(() => {
      const { innerWidth: w, innerHeight: h } = window;
      const rise = (w * 158.5) / 325;
      const edge = (y) => `polygon(0px ${y}px, ${w}px ${y - rise}px, ${w}px ${h + rise}px, 0px ${h + rise}px)`;
      document.documentElement.animate(
        { clipPath: [edge(h + rise), edge(0)] },
        { duration: 700, easing: "cubic-bezier(.65, 0, .35, 1)", pseudoElement: "::view-transition-new(root)" }
      );
    })
    .catch(() => {}); // skipped because of another click
}

export default function ThemeToggle({ label }) {
  const light = useSyncExternalStore(subscribe, isLight, () => false);
  return (
    <button type="button" className="theme-toggle" aria-label={label} aria-pressed={light} onClick={toggle}>
      <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
        <circle cx="11" cy="11" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M11 2a9 9 0 0 1 0 18z" fill="currentColor" />
      </svg>
    </button>
  );
}
