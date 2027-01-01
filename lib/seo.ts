import type { Metadata } from "next";

const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? (
  process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : undefined
);

function getSiteOrigin(value: string | undefined) {
  if (!value) return undefined;
  try {
    return new URL(value.includes("://") ? value : `https://${value}`).origin;
  } catch {
    return undefined;
  }
}

export const siteUrl = getSiteOrigin(configuredSiteUrl);
export const metadataBase = siteUrl ? new URL(siteUrl) : undefined;

export function canonicalUrl(path: string) {
  return siteUrl ? new URL(path, siteUrl).toString() : undefined;
}
export function pageMetadata(title: string, description: string, path: string): Metadata {
  const url = canonicalUrl(path);
  const image = canonicalUrl("/opengraph-image");
  const socialTitle = `${title} | Brain OS`;

  return {
    title,
    description,
    alternates: url ? { canonical: url } : undefined,
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: "Brain OS",
      title: socialTitle,
      description,
      ...(url ? { url } : {}),
      ...(image ? { images: [{ url: image, width: 1200, height: 630, alt: "Brain OS — your personal knowledge, connected" }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      ...(image ? { images: [image] } : {}),
    },
  };
}
