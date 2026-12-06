import Image from "next/image";
import { assetPath, content, paths, type Locale } from "./content";
import styles from "./landing.module.css";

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

export function LandingPage({ locale }: { locale: Locale }) {
  const copy = content[locale];
  const caption = "caption" in copy.preview ? copy.preview.caption : undefined;

  return (
    <div className={styles.site} data-locale={locale}>
      <div className={styles.container}>
        <a className={styles.skip} href="#main">{copy.skip}</a>

        <header className={styles.header}>
          <span className={styles.brand}>
            <Image src={`${assetPath}/icon.png`} width={36} height={36} alt="" unoptimized />
            {copy.brand}
          </span>
          <div className={styles.sections} aria-hidden="true">
            <span>{copy.features}</span>
            <span>{copy.stories}</span>
          </div>
          <nav className={styles.languages} aria-label={copy.languages}>
            <a href={paths.zh} lang="zh-CN" hrefLang="zh-CN" aria-current={locale === "zh" ? "page" : undefined}>中文</a>
            <a href={paths.en} lang="en" hrefLang="en" aria-current={locale === "en" ? "page" : undefined}>English</a>
          </nav>
        </header>

        <main id="main" tabIndex={-1}>
          <section className={styles.hero} aria-labelledby="hero-title">
            <div className={styles.headline}>
              <p className={styles.eyebrow}>{copy.eyebrow} <span>/</span> 01</p>
              <h1 id="hero-title">
                <strong>{copy.title[0]}</strong>{" "}
                <span>{copy.title[1]}</span>
              </h1>
            </div>

            <div className={styles.panel} aria-hidden="true" />

            <div className={styles.intro}>
              <p className={styles.lead}>{copy.lead}</p>
              <p className={styles.desktopDescription}>
                {copy.introduction[0]}{" "}
                <span>{copy.introduction[1]}</span>
              </p>
              <p className={styles.mobileDescription}>
                {copy.mobileIntroduction[0]}{" "}
                <span>{copy.mobileIntroduction[1]}</span>
              </p>
              <Download copy={copy.download} />
            </div>

            <figure className={styles.preview}>
              <div className={styles.phone}>
                <Image
                  src={copy.preview.src}
                  width={copy.preview.width}
                  height={copy.preview.height}
                  alt={copy.preview.alt}
                  unoptimized
                  loading="eager"
                  fetchPriority="high"
                />
              </div>
              {caption && <figcaption>{caption}</figcaption>}
            </figure>

            <div className={styles.signature}>
              <p className={styles.signatureName}>{copy.signature}</p>
              <p>{copy.platform}</p>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
