import about from "@/assets/img/about.webp";
import portrait from "@/assets/img/portrait.webp";
import discord from "@/assets/img/work-discord-1200.webp";
import gallery from "@/assets/img/work-gallery-1200.webp";
import game from "@/assets/img/work-game-1200.webp";
import honey from "@/assets/img/work-honey-1600.webp";
import { content, mailto, paths, shared } from "@/lib/content";
import Footer from "./Footer";
import Header from "./Header";
import HoldButton from "./HoldButton";
import LanguageHint from "./LanguageHint";
import MagneticButtons from "./MagneticButtons";
import SkeletonImage from "./SkeletonImage";
import StructuredData from "./StructuredData";

// The first project is shown large
const projects = { honey, game, gallery, discord };

export default function Home({ lang }) {
  const t = content[lang];
  const social = Object.entries(shared.social).filter(([, url]) => url);

  return (
    <>
      <a className="skip" href="#main">{t.skip}</a>
      <Header lang={lang} />

      <main id="main">
        <section className="hero wrap">
          <div className="hero__text">
            <h1 className="hero__name">
              <span className="accent">Jacob</span> <span>Mötzing</span>
            </h1>
            <p className="hero__lead">{t.hero.lead}</p>
            <div className="hero__actions">
              <a className="btn" href="#contact" data-magnetic>{t.hero.contact}</a>
              {shared.cv && (
                <a className="btn btn--outline" href={shared.cv} download data-magnetic>{t.hero.cv}</a>
              )}
            </div>
          </div>
          <SkeletonImage className="portrait" src={portrait} alt={t.hero.alt} preload />
        </section>

        <section className="work wrap" id="work">
          <h2>{t.work.title}</h2>
          <div className="work__grid">
            {Object.entries(projects).map(([id, image]) => {
              const project = t.work.projects[id];
              const url = shared.projectLinks[id];
              return (
                <article className={`project project--${id}`} key={id}>
                  <SkeletonImage className="project__image" src={image} alt={project.alt} />
                  <h3>{project.title}</h3>
                  <p>{project.text}</p>
                  <ul className="project__tags">
                    {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
                  </ul>
                  {url && (
                    <a className="project__link" href={url} aria-label={`${t.work.open}: ${project.title}`}>
                      {t.work.open}
                    </a>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        <section className="services wrap">
          <h2>{t.services.title}</h2>
          <div className="services__list">
            {t.services.items.map((item) => (
              <div key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="about wrap" id="about">
          <SkeletonImage className="about__image" src={about} alt={t.about.alt} />
          <div>
            <h2>{t.about.title}</h2>
            <p className="about__text">{t.about.text}</p>
            <dl className="facts">
              {t.about.facts.map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="wrap">
            <h2>{t.contact.title}</h2>
            <p className="contact__text">{t.contact.text}</p>
            <HoldButton href={mailto(lang)} text={t.contact} />
            <p>
              {t.contact.direct} <a href={mailto(lang)}>{shared.email}</a>
            </p>
            {social.length > 0 && (
              <ul className="contact__social" aria-label={t.contact.social}>
                {social.map(([name, url]) => (
                  <li key={name}><a href={url} rel="me">{name}</a></li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </main>

      <Footer />
      <StructuredData lang={lang} />
      <MagneticButtons />
      {lang === "en" && <LanguageHint href={paths.de} />}
    </>
  );
}
