import rawManifest from "@/data/media.json";

export type MediaItem = {
  id: string;
  src: string;
  original: string;
  width: number;
  height: number;
  alt: string;
  group: string;
  project: string;
  kind: string;
};

export const media: MediaItem[] = rawManifest as MediaItem[];

export const brandMark = media.find((item) => item.kind === "identity") ?? media[0];

export function from(index: number): MediaItem {
  return media[index % media.length];
}

export function range(start: number, end: number): MediaItem[] {
  return media.slice(start, end);
}

export const groups = ["Executive Office", "Valore Mall", "Interior Craft", "Brand"] as const;

export function byGroup(group: string): MediaItem[] {
  return media.filter((item) => item.group === group);
}

// Every local photograph, grouped for the archive view. The brand mark is shown
// in the site header/footer and is therefore excluded from the photo grid.
export const archive = media.filter((item) => item.kind !== "identity");
