import en from "@/assets/locales/en.json";
import de from "@/assets/locales/de.json";
import shared from "@/assets/locales/shared.json";

export { shared };
export const content = { en, de };
export const paths = { en: "/", de: "/de" };

// Stop the build if a text exists in only one language
function keysOf(value, path = "") {
  if (typeof value !== "object") return [path];
  return Object.entries(value).flatMap(([key, child]) => keysOf(child, `${path}.${key}`));
}
const english = new Set(keysOf(en));
const german = new Set(keysOf(de));
const unmatched = [...english, ...german].filter((key) => !english.has(key) || !german.has(key));
if (unmatched.length > 0) {
  throw new Error(`These texts exist in only one language: ${unmatched.join(", ")}`);
}

export function mailto(lang) {
  return `mailto:${shared.email}?subject=${encodeURIComponent(content[lang].contact.subject)}`;
}

export function pageMetadata(lang) {
  const { title, description } = content[lang].meta;
  return {
    metadataBase: new URL(shared.siteUrl),
    title,
    description,
    authors: [{ name: "Jacob Mötzing" }],
    icons: { icon: "/logo.svg" },
    alternates: {
      canonical: paths[lang],
      languages: { en: paths.en, de: paths.de, "x-default": paths.en },
    },
    openGraph: { title, description, url: paths[lang], locale: lang === "de" ? "de_DE" : "en_US", type: "website" },
  };
}
