/* eslint-disable @next/next/no-img-element */
import { assetPath } from "@/data/site";

type AssetImageProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  priority?: boolean;
};

export function AssetImage({ src, alt, width, height, className, priority = false }: AssetImageProps) {
  return (
    <img
      src={assetPath(src)}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={priority ? "high" : "auto"}
      className={className}
    />
  );
}
