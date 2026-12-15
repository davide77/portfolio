"use client";

import Image from "next/image";
import { useScroll, useMotionValueEvent } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useLenisRef } from "@/components/motion/lenis-context";
import { WorkScene } from "@/components/sections/home/WorkScene";
import { WORK_STAGES, WORK_STAGES_SECTION } from "@/constants/content/work-stages";

/** A scene counts as current once its leading edge passes mid-screen. */
const CURRENT_AT = 0.5;
/** Height of the strip the fixed nav sits in, for its contrast flip. */
const NAV_LINE_PX = 40;

/**
 * Picture-in-picture showcase. Scenes are sticky siblings: each one wipes up
 * over the last, and the spacer after it decides how long it holds.
 */
export function WorkScenes() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const lenisRef = useLenisRef();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", () => {
    const root = rootRef.current;
    if (!root) return;
    const tops = Array.from(root.querySelectorAll("[data-scene-start]"), (el) =>
      el.getBoundingClientRect().top,
    );
    const lastAbove = (line: number) => tops.filter((top) => top <= line).length - 1;

    setCurrent(Math.max(0, lastAbove(window.innerHeight * CURRENT_AT)));

    // Over a scene the nav lies flat above the picture, in the scene's tone.
    const under = lastAbove(NAV_LINE_PX);
    const inside = under >= 0 && root.getBoundingClientRect().bottom > NAV_LINE_PX;
    const { dataset } = document.documentElement;
    if (inside) dataset.navScene = WORK_STAGES[under].tone;
    else delete dataset.navScene;
  });

  useEffect(
    () => () => {
      delete document.documentElement.dataset.navScene;
    },
    [],
  );

  const goTo = (index: number) => {
    const start = rootRef.current?.querySelectorAll<HTMLElement>("[data-scene-start]")[index];
    if (!start) return;
    // A number, not the element: element targets stop short by the page's
    // scroll-padding, which would leave the scene half wiped.
    const top = Math.ceil(start.getBoundingClientRect().top + window.scrollY);
    const lenis = lenisRef?.current;
    if (lenis) lenis.scrollTo(top);
    else window.scrollTo({ top });
  };

  return (
    <div ref={rootRef} className="work-scenes">
      <nav className="work-scenes__strip" aria-label={WORK_STAGES_SECTION.stripLabel}>
        <ul className="work-scenes__thumbs">
          {WORK_STAGES.map((stage, i) => (
            <li key={stage.tile.slug}>
              <button
                type="button"
                className="work-scenes__thumb"
                aria-label={stage.tile.title}
                aria-current={i === current ? "true" : undefined}
                onClick={() => goTo(i)}
              >
                <Image src={stage.thumb} alt="" width={144} height={90} sizes="72px" />
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {WORK_STAGES.map((stage) => (
        <WorkScene key={stage.tile.slug} stage={stage} />
      ))}
    </div>
  );
}
