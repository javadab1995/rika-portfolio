import type { MetadataRoute } from "next";

const siteUrl = "https://rezazaearkabeh.vercel.app";
const locales = ["fa", "en"] as const;
const publicRoutes = ["", "/services", "/contact"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return publicRoutes.flatMap((route) =>
    locales.map((locale) => {
      const url = `${siteUrl}/${locale}${route}`;
      return {
        url,
        alternates: {
          languages: {
            fa: `${siteUrl}/fa${route}`,
            en: `${siteUrl}/en${route}`,
            "x-default": `${siteUrl}/fa${route}`,
          },
        },
      };
    }),
  );
}
