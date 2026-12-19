"use client";

import { useEffect } from "react";

const REACH = 60; // how close the pointer must be, in px
const MAX = 8; // furthest a button moves, in px

// Lets every [data-magnetic] element lean towards a nearby mouse pointer
export default function MagneticButtons() {
  useEffect(() => {
    const allowed = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const offsets = new WeakMap();

    function move(element, x, y) {
      offsets.set(element, { x, y });
      element.style.translate = x || y ? `${x.toFixed(1)}px ${y.toFixed(1)}px` : "";
      element.classList.toggle("is-pulled", Boolean(x || y));
    }

    function onMove(event) {
      for (const element of document.querySelectorAll("[data-magnetic]")) {
        if (element.classList.contains("is-holding")) continue;
        const now = offsets.get(element) ?? { x: 0, y: 0 };
        const box = element.getBoundingClientRect();
        // Measure from the resting place, not from where it has been pulled to
        const dx = event.clientX - (box.left - now.x + box.width / 2);
        const dy = event.clientY - (box.top - now.y + box.height / 2);
        const near =
          allowed.matches &&
          event.pointerType === "mouse" &&
          Math.abs(dx) < box.width / 2 + REACH &&
          Math.abs(dy) < box.height / 2 + REACH;

        if (near) {
          const pull = Math.min(0.2, MAX / Math.hypot(dx, dy));
          move(element, dx * pull, dy * pull);
        } else if (now.x || now.y) {
          move(element, 0, 0);
        }
      }
    }

    function release() {
      document.querySelectorAll("[data-magnetic]").forEach((element) => move(element, 0, 0));
    }

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", release);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", release);
      release();
    };
  }, []);

  return null;
}
