"use client";

import Image from "next/image";
import Link from "next/link";
import {
  motion,
  type MotionStyle,
  type MotionValue,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import { type CSSProperties, useRef, useState } from "react";
import { cx } from "@/components/cx";
import { CASE_STUDY } from "@/constants/content/case-study";
import type { StageFrame, WorkStage, WorkStageView } from "@/constants/content/work-stages";

const WINDOW_SIZES = "(min-width: 900px) 70vw, 190vw";

type Of<K extends WorkStageView["kind"]> = Extract<WorkStageView, { kind: K }>;

/** Frames for views that step; the mounted set grows as they are reached. */
function Frames({
  frames,
  active,
  wipe,
}: {
  frames: readonly StageFrame[];
  active: number;
  wipe: boolean;
}) {
  const [reach, setReach] = useState(active + 1);
  if (active + 1 > reach) setReach(active + 1);

  return frames.map((frame, i) => {
    if (i > reach) return null;
    // Wiped frames stack in order, so every earlier one stays uncovered.
    const shown = wipe ? i <= active : i === active;
    return (
      <Image
        key={frame.src}
        src={frame.src}
        alt={i === active ? frame.alt : ""}
        aria-hidden={i !== active}
        width={frame.width}
        height={frame.height}
        sizes={WINDOW_SIZES}
        className={cx(
          "work-scene__frame",
          wipe ? "work-scene__frame--wipe" : "work-scene__frame--fade",
          shown && "work-scene__frame--shown",
        )}
      />
    );
  });
}

function PagePan({ view, progress }: { view: Of<"page">; progress: MotionValue<number> }) {
  const rest = `${-view.from * 100}%`;
  const pan = useTransform(progress, [0, 1], [rest, `${-view.to * 100}%`]);
  return (
    <motion.div
      className="work-scene__pan"
      // Custom properties, so CSS can hold it still for reduced motion.
      style={{ "--scene-pan": pan, "--scene-pan-rest": rest } as MotionStyle}
    >
      <Image
        src={view.frame.src}
        alt={view.frame.alt}
        width={view.frame.width}
        height={view.frame.height}
        sizes={WINDOW_SIZES}
        className="work-scene__pan-image"
      />
    </motion.div>
  );
}

function controlsFor(view: WorkStageView): { label: string; items: readonly string[] } | null {
  switch (view.kind) {
    case "journey":
    case "switch":
      return { label: view.controlsLabel, items: view.frames.map((f) => f.label) };
    case "phones":
      return { label: view.controlsLabel, items: view.screens };
    case "page":
      return null;
  }
}

export function WorkScene({ stage }: { stage: WorkStage }) {
  const { tile, view } = stage;
  const startRef = useRef<HTMLDivElement>(null);
  const holdRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  // 0 -> 1 while the scene wipes in, then 0 -> 1 again while it holds.
  const { scrollYProgress: enter } = useScroll({
    target: startRef,
    offset: ["start end", "start start"],
  });
  const { scrollYProgress: hold } = useScroll({
    target: holdRef,
    offset: ["start end", "end end"],
  });

  const steps = view.kind === "journey" || view.kind === "switch" ? view.frames.length : 1;
  const step = useTransform(hold, (p) => Math.max(0, Math.min(steps - 1, Math.floor(p * steps))));
  // The spacer collapses when scenes are not pinned; then only buttons step.
  useMotionValueEvent(step, "change", (next) => {
    if (steps > 1 && (holdRef.current?.offsetHeight ?? 0) > 0) setActive(next);
  });

  const controls = controlsFor(view);
  const frame = view.kind === "switch" ? view.frames[active] : null;
  const field = frame?.field ?? stage.field;

  return (
    <>
      <div ref={startRef} data-scene-start />
      <motion.article
        className={cx("work-scene", `work-scene--${view.kind}`, `work-scene--${stage.tone}`)}
        style={{ "--scene-enter": enter, "--scene-field": field } as MotionStyle}
        data-transition-scope
      >
        <div className="work-scene__stage">
          {frame?.backdrop && (
            <div className="work-scene__backdrop" aria-hidden>
              <Image
                key={frame.src}
                src={frame.src}
                alt=""
                fill
                sizes="100vw"
                className="work-scene__backdrop-image"
                style={
                  {
                    "--backdrop-x": frame.backdrop.x,
                    "--backdrop-y": frame.backdrop.y,
                    "--backdrop-scale": frame.backdrop.scale,
                  } as CSSProperties
                }
              />
            </div>
          )}

          <div className="work-scene__copy">
            <h3 className="work-scene__title">{tile.title}</h3>
            <p className="work-scene__body">{tile.body}</p>
            <p className="work-scene__role">{tile.role}</p>
            <Link href={tile.href} className="work-scene__cta">
              {CASE_STUDY.viewCaseStudyLabel}
              <span className="sr-only">: {tile.title}</span>
            </Link>
          </div>

          <Link
            href={tile.href}
            tabIndex={-1}
            className="work-scene__window"
            data-transition-slug={tile.slug}
          >
            <span className="work-scene__picture">
              {(view.kind === "journey" || view.kind === "switch") && (
                <Frames frames={view.frames} active={active} wipe={view.kind === "switch"} />
              )}
              {view.kind === "page" && <PagePan view={view} progress={hold} />}
              {view.kind === "phones" && (
                <Image
                  src={view.frame.src}
                  alt={view.frame.alt}
                  width={view.frame.width}
                  height={view.frame.height}
                  sizes="(min-width: 900px) 70vw, 300vw"
                  className="work-scene__phones"
                  style={{ "--scene-screen": active } as CSSProperties}
                />
              )}
            </span>
          </Link>

          {controls && (
            <div role="group" aria-label={controls.label} className="work-scene__controls">
              {controls.items.map((item, i) => (
                <button
                  key={item}
                  type="button"
                  className="work-scene__control"
                  aria-pressed={i === active}
                  onClick={() => setActive(i)}
                >
                  {item}
                </button>
              ))}
            </div>
          )}
        </div>
      </motion.article>
      <div
        ref={holdRef}
        className="work-scenes__hold"
        style={{ "--scene-hold": stage.hold } as CSSProperties}
        aria-hidden
      />
    </>
  );
}
