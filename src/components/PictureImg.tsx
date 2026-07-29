import type { ImgHTMLAttributes } from "react";

type Props = ImgHTMLAttributes<HTMLImageElement> & {
  src: string;
  alt: string;
  sizes?: string;
};

// Given "/assets/foo.jpg" returns the webp variant paths generated at build time.
function webpVariants(src: string) {
  const m = src.match(/^(.*)\.(jpg|jpeg|png)$/i);
  if (!m) return null;
  const base = m[1];
  return {
    full: `${base}.webp`,
    w1600: `${base}-1600.webp`,
    w800: `${base}-800.webp`,
  };
}

export function PictureImg({ src, alt, sizes, ...rest }: Props) {
  const v = webpVariants(src);
  if (!v) {
    return <img src={src} alt={alt} sizes={sizes} {...rest} />;
  }
  const srcSet = `${v.w800} 800w, ${v.w1600} 1600w, ${v.full} 2400w`;
  return (
    <picture style={{ display: "contents" }}>
      <source type="image/webp" srcSet={srcSet} sizes={sizes} />
      <img src={src} alt={alt} sizes={sizes} {...rest} />
    </picture>
  );
}
