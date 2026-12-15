import type { MetadataRoute } from "next";
import { SIGNATORIES_UPDATED } from "@/lib/signatories";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: SIGNATORIES_UPDATED.iso,
      priority: 1,
    },
  ];
}
