import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";

// Left out on purpose: /coming-soon (no content yet) and /terms-and-conditions (placeholder text).
const paths = ["/", "/about-us", "/restratergy", "/relabs", "/reacademy", "/contact-reveriext"];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({ url: new URL(path, siteUrl).toString() }));
}
