import Image from "next/image";
import { assetPath, content, paths, type Locale } from "./content";
import styles from "./landing.module.css";

const previewSizes = "(max-width: 52rem) 280px, (max-width: 90rem) 25vw, 330px";

function Download({ copy }: { copy: (typeof content)[Locale]["download"] }) {
  const value = copy.href?.trim() ?? "";
  const url = URL.canParse(value) ? new URL(value) : undefined;
  const href = url?.protocol === "https:" && !url.username && !url.password ? url.href : undefined;
  const label = (
    <>
      <span className={styles.downloadIcon} aria-hidden="true" />
      {copy.label}
    </>
  );

  if (href) {
    return <a className={styles.download} href={href}>{label}</a>;
  }

  return (
    <div>
      <button className={styles.download} type="button" disabled aria-describedby="download-status">
        {label}
      </button>
      <p className={styles.downloadStatus} id="download-status">{copy.unavailable}</p>
    </div>
  );
}

function FeatureCalendar({ copy }: { copy: (typeof content)[Locale]["calendar"] }) {
  return (
    <div className={styles.calendarArt} aria-hidden="true">
      <div className={styles.calendar}>
        <p>{copy.month}</p>
        <div className={styles.calendarGrid}>
          {copy.weekdays.map((day, index) => (
            <span className={styles.weekday} key={index}>{day}</span>
          ))}
          {Array.from({ length: 6 }, (_, index) => <span key={`blank-${index}`} />)}
          {Array.from({ length: 30 }, (_, index) => {
            const day = index + 1;
            return (
              <span className={day >= 22 ? styles.journalDate : undefined} key={day}>
                {day}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function LandingPage({ locale }: { locale: Locale }) {
  const copy = content[locale];
  const caption = "caption" in copy.preview ? copy.preview.caption : undefined;

  return (
    <div className={styles.site} data-locale={locale}>
      <a className={styles.skip} href="#main">{copy.skip}</a>

      <header className={styles.header}>
        <span className={styles.brand}>
          <Image src={`${assetPath}/icon.png`} width={36} height={36} alt="" unoptimized />
          {copy.brand}
        </span>
        <nav className={styles.sections} aria-label={copy.navigation}>
          <a href="#features">{copy.features}</a>
          <a href="#stories">{copy.stories}</a>
        </nav>
        <nav className={styles.languages} aria-label={copy.languages}>
          <a href={paths.zh} lang="zh-CN" hrefLang="zh-CN" aria-current={locale === "zh" ? "page" : undefined}>中文</a>
          <a href={paths.en} lang="en" hrefLang="en" aria-current={locale === "en" ? "page" : undefined}>English</a>
        </nav>
      </header>

      <main id="main" tabIndex={-1}>
        <div className={styles.shell}>
          <section className={styles.hero} aria-labelledby="hero-title">
            <div className={styles.headline}>
              <p className={styles.eyebrow}>{copy.eyebrow}</p>
              <h1 id="hero-title">
                <strong>{copy.title[0]}</strong>{" "}
                <span>{copy.title[1]}</span>
              </h1>
            </div>

            <div className={styles.panel}>
              <div className={styles.intro}>
                <p className={styles.lead}>{copy.lead}</p>
                <p className={styles.introduction}>
                  {copy.introduction[0]}{" "}
                  <span>{copy.introduction[1]}</span>
                </p>
                <Download copy={copy.download} />
              </div>
              <p className={styles.platform}>{copy.platform}</p>
            </div>

            <figure className={styles.preview}>
              <div className={styles.phone}>
                <Image
                  src={copy.preview.src}
                  width={copy.preview.width}
                  height={copy.preview.height}
                  alt={copy.preview.alt}
                  sizes={previewSizes}
                  loading="eager"
                  fetchPriority="high"
                />
              </div>
              {caption && <figcaption>{caption}</figcaption>}
            </figure>
          </section>
        </div>

        <div className={styles.details}>
          <section className={styles.features} id="features" aria-labelledby="features-title">
            <p className={styles.eyebrow}>{copy.features}</p>
            <h2 id="features-title">{copy.featuresTitle}</h2>
            <div className={styles.featureGrid}>
              <article className={styles.feature}>
                <div className={styles.photoArt}>
                  <Image src={`${assetPath}/forest.webp`} alt="" fill sizes="(max-width: 52rem) 90vw, 28vw" />
                </div>
                <div className={styles.featureCopy}>
                  <h3>{copy.photo.title}</h3>
                  <p>{copy.photo.description}</p>
                </div>
              </article>

              <article className={styles.feature}>
                <FeatureCalendar copy={copy.calendar} />
                <div className={styles.featureCopy}>
                  <h3>{copy.calendar.title}</h3>
                  <p>{copy.calendar.description}</p>
                </div>
              </article>

              <article className={styles.feature}>
                <div className={styles.tagsArt}>
                  <Image
                    src={`${assetPath}/tags.webp`}
                    width={560}
                    height={1245}
                    alt=""
                    sizes="(max-width: 52rem) 70vw, 22vw"
                  />
                </div>
                <div className={styles.featureCopy}>
                  <h3>{copy.tags.title}</h3>
                  <p>{copy.tags.description}</p>
                </div>
              </article>
            </div>
          </section>

          <section className={styles.story} id="stories" aria-labelledby="story-title">
            <div className={styles.storyImage}>
              <Image src={`${assetPath}/coffee.webp`} alt={copy.story.photoAlt} fill sizes="(max-width: 52rem) 90vw, 45vw" />
            </div>
            <div className={styles.storyCopy}>
              <p className={styles.eyebrow}>{copy.story.example}</p>
              <time dateTime="2026-12-01">{copy.story.date}</time>
              <h2 id="story-title">{copy.story.title}</h2>
              <p>{copy.story.excerpt}</p>
            </div>
          </section>
        </div>
      </main>
      <footer className={styles.footer}>{copy.brand}</footer>
    </div>
  );
}
