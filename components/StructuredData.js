import portrait from "@/assets/img/portrait.webp";
import { content, paths, shared } from "@/lib/content";

// Describes the person and the website to search engines (schema.org)
export default function StructuredData({ lang }) {
  const t = content[lang];
  const home = new URL("/", shared.siteUrl).href;
  const person = { "@id": `${home}#person` };

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        ...person,
        name: "Jacob Mötzing",
        url: home,
        image: new URL(portrait.src, shared.siteUrl).href,
        email: `mailto:${shared.email}`,
        description: t.meta.description,
        knowsAbout: t.services.items.map((item) => item.title),
        knowsLanguage: ["de", "en"],
        sameAs: Object.values(shared.social).filter(Boolean),
      },
      {
        "@type": "WebSite",
        "@id": `${home}#website`,
        name: "Jacob Mötzing",
        url: home,
        inLanguage: Object.keys(paths),
        author: person,
        publisher: person,
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // "<" is escaped so that no text can close the script element
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
