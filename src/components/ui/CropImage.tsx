import Image from "next/image";
import clsx from "clsx";

export type Crop = { top: string; left: string; width: string; height: string };

type CropImageProps = {
  src: string;
  alt: string;
  sizes: string;
  crop?: Crop;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
};

/** Image filling its parent; `crop` reproduces Figma's image-fill crop (box relative to the frame). */
export function CropImage({ src, alt, sizes, crop, priority, className, imgClassName }: CropImageProps) {
  return (
    <div className={clsx("absolute inset-0 overflow-hidden", className)}>
      <div className="absolute" style={crop ?? { top: 0, left: 0, width: "100%", height: "100%" }}>
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={clsx("object-cover", imgClassName)} />
      </div>
    </div>
  );
}
