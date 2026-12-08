"use client";

// Every portfolio image is pre-built at a few widths by optimize.py, so this loader only picks
// the nearest file. Nothing is resized on request, which keeps first loads instant on the CDN.
//   /work/<slug>/<name>.webp -> <name>-480.webp | <name>-960.webp | <name>.webp (1600)
//   /work/<slug>/m-*.webp    -> m-*-390.webp | m-*.webp (780)
//   /img/zain-cut.webp       -> zain-cut-480.webp | zain-cut-960.webp | zain-cut.webp
export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  if (!src.endsWith(".webp")) return src;
  const base = src.slice(0, -5);
  const file = base.slice(base.lastIndexOf("/") + 1);
  if (src.startsWith("/work/")) {
    if (file.startsWith("m-")) return width <= 390 ? `${base}-390.webp` : src;
    if (width <= 480) return `${base}-480.webp`;
    if (width <= 960) return `${base}-960.webp`;
    return src;
  }
  if (src === "/img/zain-cut.webp") {
    if (width <= 480) return `${base}-480.webp`;
    if (width <= 960) return `${base}-960.webp`;
    return src;
  }
  return src;
}

/** Smallest pre-built variant at least `width` wide, for places that can't use next/image (e.g. WebGL textures). */
export function variant(src: string, width: number) {
  return imageLoader({ src, width });
}
