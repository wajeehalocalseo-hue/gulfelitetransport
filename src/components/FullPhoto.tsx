import Image from "next/image";

/**
 * Shows the whole photo, never cropped: the photo sits on a blurred, darker copy of itself that fills the frame.
 * Used for the owner's car photos, which are mostly portrait phone pictures, so the whole car stays in view in any frame.
 * The parent must be `relative` with a fixed aspect ratio and `overflow-hidden`.
 */
export default function FullPhoto({ src, alt, sizes, priority = false }: { src: string; alt: string; sizes: string; priority?: boolean }) {
  return (
    <>
      <Image src={src} alt="" aria-hidden="true" fill sizes={sizes} className="scale-110 object-cover blur-2xl brightness-75" />
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-contain" />
    </>
  );
}
