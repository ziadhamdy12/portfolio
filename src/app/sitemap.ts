import type { MetadataRoute } from "next";
import { navLinks } from "@/lib/site";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://ziadhamdy.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return navLinks.map((link) => ({
    url: `${baseUrl}${link.href === "/" ? "" : link.href}`,
    changeFrequency: "monthly",
    priority: link.href === "/" ? 1 : 0.7,
  }));
}
