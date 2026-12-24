import type { MetadataRoute } from "next";
import { SITE } from "./meta";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { en: SITE, fr: `${SITE}/fr` };
  return [
    { url: SITE, alternates: { languages } },
    { url: `${SITE}/fr`, alternates: { languages } },
  ];
}
