import { content, paths } from "@/lib/content";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";

export default function Header({ lang }) {
  const t = content[lang];
  const home = paths[lang];

  return (
    <header className="header wrap">
      <a className="header__home" href={home} aria-label={t.nav.home}>
        <Logo />
      </a>
      <nav className="header__nav" aria-label={t.nav.label}>
        <a href={`${home}#work`}>{t.nav.work}</a>
        <a href={`${home}#about`}>{t.nav.about}</a>
        <a href={`${home}#contact`}>{t.nav.contact}</a>
      </nav>
      <div className="header__tools">
        {lang === "en" ? (
          <a href={paths.de} hrefLang="de" lang="de" aria-label="DE, Deutsch" data-language-switch>DE</a>
        ) : (
          <a href={paths.en} hrefLang="en" lang="en" aria-label="EN, English" data-language-switch>EN</a>
        )}
        <ThemeToggle label={t.lightTheme} />
      </div>
    </header>
  );
}
