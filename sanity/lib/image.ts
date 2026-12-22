import imageUrlBuilder from "@sanity/image-url";
import type { SanityImageSource } from "@sanity/image-url/lib/types/types";
import { sanityClient, isSanityConfigured } from "./client";

const builder = imageUrlBuilder(sanityClient);

export function urlForImage(source?: SanityImageSource | null): string | null {
  if (!source || !isSanityConfigured()) return null;
  try {
    return builder.image(source).auto("format").quality(88).url();
  } catch {
    return null;
  }
}
