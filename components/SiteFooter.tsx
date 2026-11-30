import Link from "next/link";
import { brandMark } from "@/lib/media";
import T from "@/components/T";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-grid">
          <div className="footer-col">
            <div className="flex items-center gap-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="brand-mark" src={brandMark.src} alt="" />
              <span className="headline-sm">Khrasanti</span>
            </div>
            <span className="label-code">
              <T>Bespoke Architectural Finishing &amp; Commercial Contracting</T>
            </span>
            <p className="body-md max-w-sm mt-sm">
              <T>
                Engineering permanent spatial realities through raw stone authenticity, structural
                precision, and monumental minimalism.
              </T>
            </p>
          </div>

          <div className="footer-col">
            <span className="label-caps"><T>Atelier &amp; Presence</T></span>
            <p className="body-md">
              <T>Plot 44, Northern Choueifat Sector</T>
              <br />
              <T>New Cairo · Cairo, Egypt</T>
            </p>
            <span className="label-code text-muted mt-sm"><T>Cairo · New Cairo · MENA</T></span>
          </div>

          <div className="footer-col">
            <span className="label-caps text-right"><T>Direct Channels</T></span>
            <div className="flex flex-col gap-sm">
              <a
                className="footer-link text-right"
                href="https://instagram.com/khrasanti"
                target="_blank"
                rel="noopener noreferrer"
              >
                <T>Instagram · @khrasanti</T>
              </a>
              <a
                className="footer-link text-right"
                href="https://wa.me/201000000000"
                target="_blank"
                rel="noopener noreferrer"
              >
                <T>Direct WhatsApp Desk</T>
              </a>
              <Link className="footer-link text-right" href="/contact">
                <T>Start a Commission</T>
              </Link>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span className="label-code text-muted">
            <T>© 2026 Khrasanti Fit-out Contracting. All rights reserved.</T>
          </span>
          <span className="label-caps"><T>Cairo · New Cairo · MENA</T></span>
        </div>
      </div>
    </footer>
  );
}
