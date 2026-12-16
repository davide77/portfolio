"use client";

import { useEffect } from "react";
import { FOOTER_WASH_TRIGGER_VH } from "@/constants/config";

/**
 * Cream wash. Near the bottom of the document `--footer-wash` on <html>
 * flips from 0 to 1, and SCSS eases that change over a fraction of a second:
 * a fixed cream veil fades in while the footer flips from dark to ink text.
 * Scrolling back up reverses it.
 *
 * The frame loop keeps it in step with Lenis and with height changes; the
 * style is only written when the state changes, with no React re-render.
 * `prefers-reduced-motion` opts out entirely (no veil, calm dark footer).
 */
export function FooterWash() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      return;
    }

    const root = document.documentElement;
    let frameId = 0;
    let washed = false;

    const tick = () => {
      const distanceToBottom =
        root.scrollHeight - (window.scrollY + window.innerHeight);
      const next = distanceToBottom <= window.innerHeight * FOOTER_WASH_TRIGGER_VH;
      if (next !== washed) {
        washed = next;
        root.style.setProperty("--footer-wash", next ? "1" : "0");
      }
      frameId = window.requestAnimationFrame(tick);
    };

    frameId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(frameId);
      root.style.removeProperty("--footer-wash");
    };
  }, []);

  return <div className="footer-wash__veil" aria-hidden="true" />;
}
