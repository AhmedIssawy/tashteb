import Link from "next/link";
import type { Metadata } from "next";
import ArchiveGrid from "@/components/ArchiveGrid";
import ImagePlate from "@/components/ImagePlate";
import T from "@/components/T";
import { archive, byGroup, from } from "@/lib/media";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "The complete Khrasanti visual archive — fit-out, stone, concrete and joinery.",
};

export default function ProjectsPage() {
  return (
    <>
      <section className="shell section-xl">
        <div className="eyebrow-row">
          <span className="label-caps"><T>Dossier / Index</T></span>
          <span className="label-caps"><T>24 commissions · 33 plates</T></span>
        </div>
        <div className="hero-heading">
          <h1 className="display-hero"><T>Project archive</T></h1>
          <p className="label-code max-w-md">
            <T>
              A sequential record of built work. Each plate is a primary source: no styling, no
              retouching — only the state of the material on site.
            </T>
          </p>
        </div>
        <ImagePlate
          item={from(4)}
          caption="Administrative Headquarters · Executive Fit-out"
          index="Cover / 001"
          priority
        />
      </section>

      <section className="shell section-xl">
        <div className="eyebrow-row">
          <span className="label-caps"><T>01 / Commissions</T></span>
          <span className="label-caps"><T>Open a dossier</T></span>
        </div>
        <div className="spec-list">
          {projects.map((project) => (
            <Link className="spec-row" href={`/projects/${project.slug}`} key={project.slug}>
              <span className="label-caps text-secondary">{project.index}</span>
              <div className="flex flex-col gap-xs">
                <span className="headline-sm"><T>{project.name}</T></span>
                <span className="label-code text-muted">
                  {project.arabic} · <T>{project.location}</T> · <T>{project.area}</T> · <T>{project.scope}</T>
                </span>
              </div>
              <span className="label-caps" aria-hidden="true">→</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="shell section-xl">
        <div className="eyebrow-row">
          <span className="label-caps"><T>02 / Complete Photographic Record</T></span>
          <span className="label-caps"><T>33 plates · all local source images</T></span>
        </div>
        <ArchiveGrid />
      </section>

      <section className="shell section-xl">
        <div className="eyebrow-row">
          <span className="label-caps"><T>03 / Index by Material</T></span>
          <span className="label-caps"><T>Executive · Concrete · Interior</T></span>
        </div>
        <div className="stack">
          {[
            { name: "Executive Office", note: "Custom joinery, lighting and executive fit-out." },
            { name: "Valore Mall", note: "Raw structural concrete, documented before finishes." },
            { name: "Interior Craft", note: "Delivered interiors and site documentation." },
          ].map((group) => (
            <div className="flex flex-col gap-md" key={group.name}>
              <div className="eyebrow-row">
                <span className="headline-md"><T>{group.name}</T></span>
                <span className="label-code"><T>{group.note}</T></span>
              </div>
              <ArchiveGrid items={byGroup(group.name)} showMeta={false} />
            </div>
          ))}
        </div>
      </section>

      <section className="shell section-xl">
        <Link className="next-banner" href="/contact">
          <ImagePlate item={from(31)} className="next-banner" sizes="100vw" />
          <div className="next-banner-scrim" />
          <div className="next-banner-content">
            <div className="flex items-center justify-between">
              <span className="label-caps text-secondary"><T>Next commission · Enquiries</T></span>
              <span className="next-arrow" aria-hidden="true">→</span>
            </div>
            <h2 className="headline-lg"><T>Commission a permanent interior</T></h2>
          </div>
        </Link>
      </section>
    </>
  );
}
