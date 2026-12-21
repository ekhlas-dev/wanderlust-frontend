const FALLBACK_IMAGE = "/assets/destinations/image1.png";

// Destination images are rendered through next/image, whose remotePatterns
// only allow images.unsplash.com. Anything else (arbitrary hosts supplied
// through the create/edit forms) falls back to a local asset instead of
// throwing at render time or hot-loading an untrusted origin.
export function getSafeDestinationImageSrc(value) {
  if (typeof value !== "string" || !value.trim()) {
    return FALLBACK_IMAGE;
  }
  const src = value.trim();
  if (src.startsWith("/")) {
    return src;
  }
  try {
    const url = new URL(src);
    if (url.protocol === "https:" && url.hostname === "images.unsplash.com") {
      return src;
    }
  } catch {
    return FALLBACK_IMAGE;
  }
  return FALLBACK_IMAGE;
}

// Profile avatars are plain <img> tags (the visitor only ever sees their
// own), so any https URL is acceptable there — but never javascript:, data:,
// or other non-https schemes.
export function isSafeHttpsImageUrl(value) {
  if (typeof value !== "string" || !value.trim()) {
    return false;
  }
  try {
    return new URL(value.trim()).protocol === "https:";
  } catch {
    return false;
  }
}
