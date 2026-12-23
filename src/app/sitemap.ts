import type { MetadataRoute } from "next";

// Static export requires metadata routes to be statically rendered.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  // Set NEXT_PUBLIC_SITE_URL to the approved production origin at deployment.
  // Do not publish placeholder or invented business domains.
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!configuredUrl) return [];

  const base = configuredUrl.replace(/\/+$/, "");
  const paths = [
    "", "about", "how-it-works", "examples",
    "examples/example-a", "examples/example-b", "examples/example-c",
    "questions", "branches", "support", "visit-checklist",
    "disclosures", "privacy",
  ];

  return paths.map((path) => ({
    url: `${base}/${path}${path ? "/" : ""}`,
    lastModified: new Date(),
  }));
}
