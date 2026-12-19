import { content, paths } from "@/lib/content";
import Footer from "./Footer";
import Header from "./Header";

export default function NotFound({ lang }) {
  const t = content[lang].notFound;
  return (
    <>
      <Header lang={lang} />
      <main className="missing wrap">
        <p className="missing__code" aria-hidden="true">404</p>
        <h1>{t.title}</h1>
        <p>{t.text}</p>
        <a className="btn" href={paths[lang]}>{t.back}</a>
      </main>
      <Footer />
    </>
  );
}
