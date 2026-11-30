import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ImagePlate from "@/components/ImagePlate";
import T from "@/components/T";
import { getProject, nextProject, projects } from "@/data/projects";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  return { title: project?.name ?? "Project", description: project?.summary };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const incoming = nextProject(slug);

  return (
    <>
      <section className="shell section-xl">
        <div className="eyebrow-row">
          <span className="label-caps"><T>Dossier</T> · {project.index}</span>
          <Link className="label-caps text-secondary" href="/projects">
            <T>← All projects</T>
          </Link>
        </div>
        <div className="hero-heading">
          <h1 className="display-hero"><T>{project.name}</T></h1>
          <p className="label-code">
            <T>{project.location}</T> · <T>{project.area}</T> · <T>{project.scope}</T>
          </p>
        </div>
        <ImagePlate
          item={project.hero}
          caption={<><T>{project.name}</T> · {project.year}</>}
          index={`${project.index} / Cover`}
          priority
        />
      </section>

      <section className="shell section-xl">
        <div className="two-col">
          <div className="flex flex-col gap-md">
            <span className="label-caps"><T>01 / Brief</T></span>
            <h2 className="headline-lg">{project.arabic}</h2>
          </div>
          <p className="body-lg"><T>{project.summary}</T></p>
        </div>

        <div className="spec-list mt-xl">
          {[
            ["Location", project.location],
            ["Gross area", project.area],
            ["Scope", project.scope],
            ["Year", project.year],
            ["Material register", "Stone · Terrazzo · Brass · Micro-cement"],
          ].map(([label, value]) => (
            <div className="spec-row" key={label}>
              <span className="label-caps"><T>{label}</T></span>
              <span className="label-code"><T>{value}</T></span>
            </div>
          ))}
        </div>
      </section>

      <section className="shell section-xl stack">
        {project.plates.map((plate, i) => (
          <ImagePlate
            key={plate.id}
            item={plate}
            className="plate-tall"
            index={`Plate 0${i + 1}`}
            caption={<><T>{project.name}</T> · <T>on-site documentation</T></>}
          />
        ))}
      </section>

      <section className="shell section-xl">
        <div className="eyebrow-row">
          <span className="label-caps"><T>02 / Material Register</T></span>
          <span className="label-caps"><T>Four surface studies</T></span>
        </div>
        <div className="material-grid">
          {["Marble", "Terrazzo", "Basalt", "Brass"].map((label, i) => (
            <div className="material-cell" key={label}>
              <ImagePlate item={project.materials[i]} className="material-cell" sizes="(max-width: 768px) 50vw, 25vw" />
              <span className="material-label label-caps">{`0${i + 1} / `}<T>{label}</T></span>
            </div>
          ))}
        </div>
      </section>

      <section className="shell section-xl" style={{ paddingBottom: 0 }}>
        <Link className="next-banner" href={`/projects/${incoming.slug}`}>
          <ImagePlate item={incoming.hero} className="next-banner" sizes="100vw" />
          <div className="next-banner-scrim" />
          <div className="next-banner-content">
            <div className="flex items-center justify-between">
              <span className="label-caps text-secondary"><T>Sequential commission ·</T> {incoming.index}</span>
              <span className="next-arrow" aria-hidden="true">→</span>
            </div>
            <div className="flex flex-col gap-sm md:flex-row md:items-end md:justify-between">
              <div className="flex flex-col gap-xs">
                <span className="label-caps"><T>Incoming portfolio dossier</T></span>
                <h2 className="headline-lg"><T>{incoming.name}</T></h2>
              </div>
              <span className="label-code">
                <T>{incoming.location}</T> · <T>{incoming.area}</T> · <T>{incoming.scope}</T>
              </span>
            </div>
          </div>
        </Link>
      </section>
    </>
  );
}
