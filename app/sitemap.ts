import type { MetadataRoute } from "next"

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://uranusnepal.asia"
  const paths = ["", "/destinations", "/destinations/uk", "/destinations/usa", "/destinations/canada", "/destinations/australia", "/destinations/germany", "/applied-courses", "/services", "/about", "/resources", "/contact", "/privacy-policy", "/terms-of-service", "/site-map"]
  return paths.map((p) => ({ url: base + p, lastModified: new Date("2026-12-31") }))
}
