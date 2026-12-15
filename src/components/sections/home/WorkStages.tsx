import Link from "next/link";
import { WorkScenes } from "@/components/sections/home/WorkScenes";
import { SectionHead } from "@/components/ui/SectionHead";
import { WORK_BENTO } from "@/constants/content/work-bento";
import { WORK_INDEX, WORK_STAGES_SECTION } from "@/constants/content/work-stages";

/** Selected work: full-screen colour scenes, then a typographic index. */
export function WorkStages() {
  return (
    <section className="work-stages" aria-labelledby="work-stages-title">
      <div className="container-atmosphere">
        <SectionHead
          eyebrow={WORK_BENTO.eyebrow}
          headline={WORK_BENTO.headline}
          size="display"
          headingId="work-stages-title"
          className="work-stages__head"
        />
      </div>

      <WorkScenes />

      <div className="container-atmosphere">
        <h3 className="work-index__heading">{WORK_STAGES_SECTION.indexTitle}</h3>
        <ul className="work-index">
          {WORK_INDEX.map((tile) => (
            <li key={tile.slug} className="work-index__item" data-transition-slug={tile.slug}>
              <Link href={tile.href} className="work-index__link">
                <span className="work-index__title">{tile.title}</span>
                <span className="work-index__body">{tile.body}</span>
                <span className="work-index__role">{tile.role}</span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="work-bento__footer has-mt-6">
          <p className="is-cream text-sm has-m-0">{WORK_BENTO.archiveLabel}</p>
          <Link href={WORK_BENTO.archiveHref} className="work-bento__archive-cta">
            {WORK_BENTO.archiveCta}
          </Link>
        </div>
      </div>
    </section>
  );
}
