"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { brandMark } from "@/lib/media";
import { useLanguage } from "@/components/LanguageProvider";
import T from "@/components/T";

const links = [
  { href: "/projects", label: "Projects" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

function isActive(pathname: string, href: string) {
  if (href === "/projects") return pathname.startsWith("/projects");
  return pathname === href;
}

export default function SiteHeader() {
  const pathname = usePathname();
  const { lang, setLang } = useLanguage();

  return (
    <header className="site-header">
      <div className="shell site-header-inner">
        <Link className="brand" href="/" aria-label="Khrasanti — home">
          <span className="brand-en">Khrasanti</span>
          <span className="brand-ar">خرسانتي</span>
        </Link>

        <nav className="main-nav" aria-label="Primary navigation">
          {links.map((link) => (
            <Link
              key={link.href}
              className="nav-link"
              href={link.href}
              data-active={isActive(pathname, link.href)}
              aria-current={isActive(pathname, link.href) ? "page" : undefined}
            >
              <T>{link.label}</T>
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-md">
          <div className="lang-switch" aria-label="Language">
            <button
              type="button"
              data-active={lang === "ar"}
              aria-pressed={lang === "ar"}
              onClick={() => setLang("ar")}
            >
              AR
            </button>
            <span className="text-muted">|</span>
            <button
              type="button"
              data-active={lang === "en"}
              aria-pressed={lang === "en"}
              onClick={() => setLang("en")}
            >
              EN
            </button>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="avatar-logo" src={brandMark.src} alt="Khrasanti logo" />
        </div>
      </div>
    </header>
  );
}
