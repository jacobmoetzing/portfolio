import about from "@/assets/img/about.webp";
import portrait from "@/assets/img/portrait.webp";
import arcade from "@/assets/img/work-arcade-1200.webp";
import discord from "@/assets/img/work-discord-1200.webp";
import unterwegs from "@/assets/img/work-unterwegs-1200.webp";
import { content, mailto, paths, shared } from "@/lib/content";
import Footer from "./Footer";
import Header from "./Header";
import HoldButton from "./HoldButton";
import LanguageHint from "./LanguageHint";
import MagneticButtons from "./MagneticButtons";
import SkeletonImage from "./SkeletonImage";
import StructuredData from "./StructuredData";

// The first project gets the tall tile
const projects = { arcade, unterwegs, discord };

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
              const links = [
                [t.work.open, shared.projectLinks[id]],
                [t.work.code, shared.projectCode[id]],
              ].filter(([, url]) => url);
              return (
                <article className={`project project--${id}`} key={id}>
                  <SkeletonImage className="project__image" src={image} alt={project.alt} />
                  <h3>{project.title}</h3>
                  <p>{project.text}</p>
                  <ul className="project__tags">
                    {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
                  </ul>
                  {links.length > 0 && (
                    <p className="project__links">
                      {links.map(([label, url]) => (
                        <a key={url} href={url} aria-label={`${label}: ${project.title}`}>{label}</a>
                      ))}
                    </p>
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
