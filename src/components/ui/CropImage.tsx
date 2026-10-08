import Image from "next/image";
import clsx from "clsx";

export type Crop = { top: string; left: string; width: string; height: string };

type CropImageProps = {
  src: string;
  alt: string;
  sizes: string;
  crop?: Crop;
  priority?: boolean;
  /** Fetch immediately without a preload hint — for images parked off-screen by transforms (pinned stacks). */
  eager?: boolean;
  className?: string;
  imgClassName?: string;
};

/** `sizes` describes the slot; a Figma crop wider than the slot renders the image larger, so scale every length. */
function cropSizes(sizes: string, crop?: Crop) {
  const f = crop ? parseFloat(crop.width) / 100 : 1;
  if (!(f > 1)) return sizes;
  return sizes
    .split(",")
    .map((entry) => entry.replace(/([\d.]+)(px|vw)\s*$/, (_, n: string, unit: string) => `${Math.ceil(parseFloat(n) * f)}${unit}`))
    .join(",");
}

/** Image filling its parent; `crop` reproduces Figma's image-fill crop (box relative to the frame). */
export function CropImage({ src, alt, sizes, crop, priority, eager, className, imgClassName }: CropImageProps) {
  return (
    <div className={clsx("absolute inset-0 overflow-hidden", className)}>
      <div className="absolute" style={crop ?? { top: 0, left: 0, width: "100%", height: "100%" }}>
        <Image src={src} alt={alt} fill sizes={cropSizes(sizes, crop)} priority={priority} loading={priority ? undefined : eager ? "eager" : "lazy"} className={clsx("object-cover", imgClassName)} />
      </div>
    </div>
  );
}
