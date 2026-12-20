import { paths, shared } from "@/lib/content";

const url = (lang) => new URL(paths[lang], shared.siteUrl).href;

export default function sitemap() {
  const languages = { en: url("en"), de: url("de"), "x-default": url("en") };
  return Object.keys(paths).map((lang) => ({ url: url(lang), alternates: { languages } }));
}
