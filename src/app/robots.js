import { siteConfig } from "@/lib/config";

export default function robots() {
  const baseUrl = siteConfig.url || "https://natslab.com";
  
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/user", "/login", "/signup", "/api"],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
