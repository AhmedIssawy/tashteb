import Link from "next/link";
import type { Metadata } from "next";
import ArchiveGrid from "@/components/ArchiveGrid";
import ImagePlate from "@/components/ImagePlate";
import T from "@/components/T";
import { TInput, TTextarea } from "@/components/TFields";
import { from, range } from "@/lib/media";

export const metadata: Metadata = {
  title: "Contact",
  description: "Start a commission with Khrasanti — Cairo, New Cairo and MENA.",
};

export default function ContactPage() {
  return (
    <>
      <section className="shell section-xl">
        <div className="eyebrow-row">
          <span className="label-caps"><T>Enquiries / Direct</T></span>
          <span className="label-caps"><T>Cairo · New Cairo · MENA</T></span>
        </div>
        <div className="hero-heading">
          <h1 className="display-hero"><T>Start a commission</T></h1>
          <p className="label-code max-w-md">
            <T>
              Send the drawings, the programme, or simply the ambition. We will respond with a clear
              position on scope and sequence.
            </T>
          </p>
        </div>
        <ImagePlate item={from(16)} caption="Interior fit-out · site documentation" index="00 / Contact" priority />
      </section>

      <section className="shell section-xl">
        <div className="two-col">
          <div className="flex flex-col gap-lg">
            <span className="label-caps"><T>01 / Project Enquiry</T></span>
            <div className="flex flex-col gap-sm">
              <span className="headline-md"><T>Tell us what you are building.</T></span>
              <p className="body-md">
                <T>
                  Include location, approximate area and intended delivery date. Drawings are welcome
                  but not required at first contact.
                </T>
              </p>
            </div>
            <div className="spec-list mt-md">
              {[
                ["Atelier", "Plot 44, Northern Choueifat Sector, New Cairo"],
                ["Region", "Cairo · New Cairo · MENA"],
                ["Instagram", "Instagram · @khrasanti"],
                ["WhatsApp", "Direct project desk"],
              ].map(([label, value]) => (
                <div className="spec-row" key={label}>
                  <span className="label-caps"><T>{label}</T></span>
                  <span className="label-code"><T>{value}</T></span>
                </div>
              ))}
            </div>
          </div>

          <form className="form-grid" aria-label="Project enquiry form">
            <div className="field">
              <label htmlFor="name"><T>Full name</T></label>
              <TInput id="name" name="name" placeholder="Your name" required />
            </div>
            <div className="field">
              <label htmlFor="email"><T>Email address</T></label>
              <TInput id="email" name="email" type="email" placeholder="you@company.com" required />
            </div>
            <div className="field">
              <label htmlFor="project"><T>Project type</T></label>
              <select id="project" name="project" defaultValue="">
                <option value="" disabled><T>Select a scope</T></option>
                <option><T>Commercial Fit-out</T></option>
                <option><T>Stone & terrazzo</T></option>
                <option><T>Bespoke Joinery</T></option>
                <option><T>Turnkey Contracting</T></option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="location"><T>Location</T></label>
              <TInput id="location" name="location" placeholder="City, district" />
            </div>
            <div className="field" style={{ gridColumn: "1 / -1" }}>
              <label htmlFor="message"><T>Project brief</T></label>
              <TTextarea id="message" name="message" placeholder="Area, programme, intended start…" />
            </div>
            <div style={{ gridColumn: "1 / -1" }} className="flex items-center gap-md">
              <button className="btn-primary" type="submit">
                <T>Send enquiry →</T>
              </button>
              <span className="label-caps"><T>Or reach the direct WhatsApp desk</T></span>
            </div>
          </form>
        </div>
      </section>

      <section className="shell section-xl">
        <div className="eyebrow-row">
          <span className="label-caps"><T>02 / Recent Site Record</T></span>
          <span className="label-caps"><T>April — August 2026</T></span>
        </div>
        <ArchiveGrid items={range(13, 17)} showMeta={false} />
      </section>

      <section className="shell section-xl">
        <Link className="next-banner" href="mailto:studio@khrasanti.com">
          <ImagePlate item={from(3)} className="next-banner" sizes="100vw" />
          <div className="next-banner-scrim" />
          <div className="next-banner-content">
            <div className="flex items-center justify-between">
              <span className="label-caps text-secondary"><T>Direct channel · studio@khrasanti.com</T></span>
              <span className="next-arrow" aria-hidden="true">→</span>
            </div>
            <h2 className="headline-lg"><T>Write to the atelier</T></h2>
          </div>
        </Link>
      </section>
    </>
  );
}
