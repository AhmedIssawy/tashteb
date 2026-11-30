import Image from "next/image";
import type { ReactNode } from "react";
import type { MediaItem } from "@/lib/media";
import T from "@/components/T";

type Props = {
  item: MediaItem;
  className?: string;
  caption?: ReactNode;
  index?: ReactNode;
  priority?: boolean;
  sizes?: string;
  alt?: string;
};

function renderNode(node: ReactNode) {
  return typeof node === "string" ? <T>{node}</T> : node;
}

export default function ImagePlate({
  item,
  className = "plate-hero",
  caption,
  index,
  priority = false,
  sizes = "100vw",
  alt,
}: Props) {
  return (
    <figure className={`plate ${className}`} style={{ margin: 0 }}>
      <Image
        src={item.src}
        alt={alt ?? item.alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
      />
      {(caption || index) && (
        <figcaption className="plate-caption">
          {index && <span className="label-caps text-secondary">{renderNode(index)}</span>}
          {caption && <span className="label-code">{renderNode(caption)}</span>}
        </figcaption>
      )}
    </figure>
  );
}
