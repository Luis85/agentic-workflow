// Astro sets BASE_URL from the `base` config at build time — no custom
// injection needed. Falls back to "/" for local dev when base is not set.
const rawBase: string = import.meta.env.BASE_URL ?? "/";

export const siteBase = rawBase.endsWith("/") ? rawBase : `${rawBase}/`;

export function siteAssetHref(path: string): string {
  return `${siteBase}${path.replace(/^\/+/, "")}`;
}
