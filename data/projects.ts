import { from, type MediaItem } from "@/lib/media";

export type Project = {
  slug: string;
  index: string;
  name: string;
  arabic: string;
  location: string;
  area: string;
  scope: string;
  year: string;
  summary: string;
  hero: MediaItem;
  plates: MediaItem[];
  materials: MediaItem[];
  nextSlug: string;
};

export const projects: Project[] = [
  {
    slug: "almaza-pavilion",
    index: "09",
    name: "Almaza Pavilion",
    arabic: "جناح الماظة",
    location: "New Cairo",
    area: "4,200 m²",
    scope: "Commercial Fit-out",
    year: "2025",
    summary:
      "A commercial interior where stone, terrazzo and brass are treated as structural facts rather than decoration. Every junction was resolved on site before a single surface was fixed.",
    hero: from(29),
    plates: [from(17), from(18), from(19)],
    materials: [from(29), from(30), from(31), from(32)],
    nextSlug: "zayed-business-atrium",
  },
  {
    slug: "zayed-business-atrium",
    index: "10",
    name: "Zayed Business Atrium",
    arabic: "أتريوم الشيخ زايد",
    location: "Sheikh Zayed",
    area: "7,800 m²",
    scope: "Atrium Expansion",
    year: "2025",
    summary:
      "A monumental atrium extension defined by uninterrupted vertical planes, calibrated daylight and a single continuous material language from floor to soffit.",
    hero: from(30),
    plates: [from(20), from(21), from(22)],
    materials: [from(30), from(31), from(32), from(33)],
    nextSlug: "valore-mall",
  },
  {
    slug: "valore-mall",
    index: "11",
    name: "Valore Mall",
    arabic: "مول فالوري",
    location: "New Cairo · Talaat Harb Axis",
    area: "11,500 m²",
    scope: "Structural Concrete Works",
    year: "2026",
    summary:
      "Raw structural concrete documented at every stage. The project records the exact moment engineering becomes architecture, before any finish is applied.",
    hero: from(5),
    plates: [from(6), from(7), from(8)],
    materials: [from(9), from(10), from(11), from(12)],
    nextSlug: "headquarters-fit-out",
  },
  {
    slug: "headquarters-fit-out",
    index: "12",
    name: "Administrative Headquarters",
    arabic: "المقر الإداري",
    location: "Fifth Settlement",
    area: "3,100 m²",
    scope: "Executive Fit-out",
    year: "2026",
    summary:
      "An executive workplace reduced to its essentials: proportion, light, and the tactile precision of custom joinery. No ornament, no excess, only permanence.",
    hero: from(4),
    plates: [from(0), from(1), from(2)],
    materials: [from(3), from(4), from(14), from(15)],
    nextSlug: "almaza-pavilion",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function nextProject(slug: string): Project {
  const current = getProject(slug) ?? projects[0];
  return getProject(current.nextSlug) ?? projects[0];
}
