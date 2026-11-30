import Image from "next/image";
import { archive, type MediaItem } from "@/lib/media";
import T from "@/components/T";

type Props = {
  items?: MediaItem[];
  showMeta?: boolean;
};

export default function ArchiveGrid({ items = archive, showMeta = true }: Props) {
  return (
    <div className="archive-grid">
      {items.map((item, i) => (
        <article className="archive-cell" key={item.id}>
          <Image
            src={item.src}
            alt={item.alt}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover"
          />
          <span className="archive-index label-caps">{String(i + 1).padStart(2, "0")}</span>
          {showMeta && (
            <div className="archive-cell-meta">
              <span className="label-caps text-secondary"><T>{item.group}</T></span>
              <span className="label-code"><T>{item.project}</T></span>
            </div>
          )}
        </article>
      ))}
    </div>
  );
}
