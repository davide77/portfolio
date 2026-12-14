import { cx } from "@/components/cx";

type EyebrowSurface = "ink" | "paper";

type EyebrowLabelProps = {
  children: string;
  surface?: EyebrowSurface;
  className?: string;
};

/** Eyebrow row (JetBrains Mono caps) above a section heading. Plain label, no section number. */
export function EyebrowLabel({ children, surface = "ink", className }: EyebrowLabelProps) {
  return (
    <p className={cx("eyebrow-label", `eyebrow-label--${surface}`, className)}>
      <span className="eyebrow-label__text">{children}</span>
    </p>
  );
}
