import Link from "next/link";
import type { Metadata } from "next";
import ArchiveGrid from "@/components/ArchiveGrid";
import ImagePlate from "@/components/ImagePlate";
import T from "@/components/T";
import { from, range } from "@/lib/media";

export const metadata: Metadata = {
  title: "Services",
  description: "Fit-out, stone, terrazzo, joinery and turnkey contracting — executed as a single discipline.",
};

const services = [
  {
    no: "01",
    name: "Commercial Fit-out",
    body: "Complete interior execution from setting-out drawings to final handover. Partitions, ceilings, flooring and integrated services resolved as one continuous system.",
    image: from(0),
  },
  {
    no: "02",
    name: "Stone & Terrazzo",
    body: "Sourced, templated and installed by our own crews. Marble, basalt and terrazzo are treated as structural material, not applied decoration.",
    image: from(6),
  },
  {
    no: "03",
    name: "Bespoke Joinery",
    body: "Custom millwork, wall panelling and fixed furniture fabricated to millimetre tolerance and finished on site.",
    image: from(2),
  },
  {
    no: "04",
    name: "Turnkey Contracting",
    body: "A single point of responsibility for programme, procurement, quality and site safety across the full commission.",
    image: from(17),
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="shell section-xl">
        <div className="eyebrow-row">
          <span className="label-caps"><T>Capability / Register</T></span>
          <span className="label-caps"><T>Four disciplines · one standard</T></span>
        </div>
        <div className="hero-heading">
          <h1 className="display-hero"><T>Services</T></h1>
          <p className="label-code max-w-md">
            <T>
              We do not sub-contract the parts of a building that define how it feels. Every critical
              surface remains inside our own scope.
            </T>
          </p>
        </div>
        <ImagePlate item={from(5)} caption="Valore Mall · structural concrete works" index="Cover / 001" priority />
      </section>

      <section className="shell section-xl">
        <div className="eyebrow-row">
          <span className="label-caps"><T>01 / Scope of Work</T></span>
          <span className="label-caps"><T>Cairo · New Cairo · MENA</T></span>
        </div>
        <div className="flex flex-col">
          {services.map((service) => (
            <article className="service-row" key={service.no}>
              <span className="label-caps text-secondary">{service.no}</span>
              <ImagePlate item={service.image} className="service-plate" sizes="(max-width: 900px) 100vw, 40vw" />
              <div className="flex flex-col gap-md">
                <h2 className="headline-md"><T>{service.name}</T></h2>
                <p className="body-md"><T>{service.body}</T></p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="shell section-xl">
        <div className="eyebrow-row">
          <span className="label-caps"><T>02 / Evidence</T></span>
          <span className="label-caps"><T>Photographic record</T></span>
        </div>
        <ArchiveGrid items={range(0, 17)} showMeta={false} />
      </section>

      <section className="shell section-xl">
        <Link className="next-banner" href="/contact">
          <ImagePlate item={from(33)} className="next-banner" sizes="100vw" />
          <div className="next-banner-scrim" />
          <div className="next-banner-content">
            <div className="flex items-center justify-between">
              <span className="label-caps text-secondary"><T>Procurement · Enquiries</T></span>
              <span className="next-arrow" aria-hidden="true">→</span>
            </div>
            <h2 className="headline-lg"><T>Discuss a scope of work</T></h2>
          </div>
        </Link>
      </section>
    </>
  );
}
