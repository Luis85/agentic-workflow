const configuredSiteBase = import.meta.env.PUBLIC_SITE_BASE || "/";

export const siteBase = configuredSiteBase.endsWith("/")
  ? configuredSiteBase
  : `${configuredSiteBase}/`;

export function siteAssetHref(path: string): string {
  return `${siteBase}${path.replace(/^\/+/, "")}`;
}
