import Link from "next/link";
import ImagePlate from "@/components/ImagePlate";
import ArchiveGrid from "@/components/ArchiveGrid";
import T from "@/components/T";
import { from, range } from "@/lib/media";
import { projects } from "@/data/projects";

export default function HomePage() {
  const featured = projects.slice(0, 3);

  return (
    <>
      <section className="shell section-xl">
        <div className="eyebrow-row">
          <span className="label-caps"><T>Khrasanti · Contracting</T></span>
          <span className="label-caps"><T>Cairo · New Cairo · MENA</T></span>
        </div>

        <div className="hero-heading">
          <h1 className="display-hero"><T>Built to outlast the moment.</T></h1>
          <div className="flex flex-col gap-sm md:flex-row md:items-end md:justify-between">
            <p className="label-code max-w-md">
              <T>
                Bespoke architectural finishing and commercial contracting. Raw stone, milled brass
                and structural precision — resolved on site.
              </T>
            </p>
            <span className="label-caps text-secondary"><T>Selected commissions · 2025—2026</T></span>
          </div>
        </div>

        <ImagePlate
          item={from(29)}
          caption="Administrative Headquarters · Fifth Settlement · Executive Fit-out"
          index="00 / Cover"
          priority
        />
      </section>

      <section className="shell section-xl">
        <div className="two-col">
          <div className="flex flex-col gap-md">
            <span className="label-caps"><T>01 / Position</T></span>
            <h2 className="headline-lg"><T>A private gallery of permanent interiors.</T></h2>
          </div>
          <div className="flex flex-col gap-lg">
            <p className="body-lg">
              <T>
                We work at the intersection of raw material authenticity and sterile technical
                precision. There is no ornament here — only mass, proportion and the quiet authority
                of surfaces that have been resolved down to the last junction.
              </T>
            </p>
            <p className="body-md">
              <T>
                Every commission is treated as a dossier: documented, measured and executed with the
                discipline of an engineering drawing. The result is not decoration. It is a spatial
                fact.
              </T>
            </p>
            <Link className="btn-secondary" href="/projects">
              <T>Explore the archive</T>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="shell section-xl">
        <div className="eyebrow-row">
          <span className="label-caps"><T>02 / Selected Work</T></span>
          <span className="label-caps"><T>Three of twenty-four commissions</T></span>
        </div>

        <div className="stack">
          {featured.map((project) => (
            <Link href={`/projects/${project.slug}`} key={project.slug} className="block">
              <ImagePlate
                item={project.plates[0]}
                className="plate-tall"
                caption={<><T>{project.location}</T> · <T>{project.area}</T> · <T>{project.scope}</T></>}
                index={<>{project.index} / <T>{project.name}</T></>}
                sizes="100vw"
              />
            </Link>
          ))}
        </div>
      </section>

      <section className="shell section-xl">
        <div className="eyebrow-row">
          <span className="label-caps"><T>03 / Material Register</T></span>
          <span className="label-caps"><T>Stone · Terrazzo · Basalt · Brass</T></span>
        </div>
        <div className="material-grid">
          {["Marble", "Terrazzo", "Basalt", "Brass"].map((label, i) => (
            <div className="material-cell" key={label}>
              <ImagePlate item={from(29 + i)} className="material-cell" sizes="(max-width: 768px) 50vw, 25vw" />
              <span className="material-label label-caps text-on-surface">{`0${i + 1} / `}<T>{label}</T></span>
            </div>
          ))}
        </div>
      </section>

      <section className="shell section-xl">
        <div className="eyebrow-row">
          <span className="label-caps"><T>04 / Visual Archive</T></span>
          <Link className="label-caps text-secondary" href="/projects">
            <T>View all photographs →</T>
          </Link>
        </div>
        <ArchiveGrid items={range(17, 29)} />
      </section>

      <section className="shell section-xl">
        <Link className="next-banner" href="/projects">
          <ImagePlate item={from(30)} className="next-banner" sizes="100vw" />
          <div className="next-banner-scrim" />
          <div className="next-banner-content">
            <div className="flex items-center justify-between">
              <span className="label-caps text-secondary"><T>The full dossier · 33 photographs</T></span>
              <span className="next-arrow" aria-hidden="true">→</span>
            </div>
            <h2 className="headline-lg"><T>Enter the project archive</T></h2>
          </div>
        </Link>
      </section>
    </>
  );
}
