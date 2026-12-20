import { shared } from "@/lib/content";

export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${shared.siteUrl}/sitemap.xml`,
  };
}
