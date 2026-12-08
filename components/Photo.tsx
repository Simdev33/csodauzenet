import Image from "next/image";
import { photoUrl } from "@/lib/site";

/** Unsplash-fotó next/image-dzsel (a szülő legyen relative és méretezett) */
export default function Photo({
  id,
  alt,
  sizes = "100vw",
  className = "object-cover",
  priority = false,
}: {
  id: string;
  alt: string;
  sizes?: string;
  className?: string;
  priority?: boolean;
}) {
  return <Image src={photoUrl(id, 2000)} alt={alt} fill sizes={sizes} className={className} priority={priority} />;
}
