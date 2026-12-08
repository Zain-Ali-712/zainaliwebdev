import Image from "next/image";
import { media } from "@/content/media";

/**
 * A pre-built project screenshot: the right-sized WebP from the CDN, with a tiny blurred preview
 * shown instantly while the sharp image loads.
 */
export function Shot({
  src,
  alt,
  sizes,
  className = "",
  preload = false,
  eager = false,
}: {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  /** Above-the-fold hero: adds a <link rel=preload> in the head. */
  preload?: boolean;
  /** Load now without a preload hint (e.g. a horizontal gallery that slides into view). */
  eager?: boolean;
}) {
  const m = media[src];
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      preload={preload}
      loading={preload || eager ? "eager" : "lazy"}
      placeholder={m ? "blur" : "empty"}
      blurDataURL={m?.blur}
      className={className}
    />
  );
}
