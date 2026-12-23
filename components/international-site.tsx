/* Regional links load a new document so SSR language and locale metadata stay aligned. */
import { INTERNATIONAL_CONTENT } from "../lib/international-content";
import { API_PLATFORM_COPY, API_PLATFORM_LINKS } from "../lib/api-platform";
import { HomeContent } from "./home-content";
import { AgentPlatformContent } from "./agent-platform-content";
import { LanguagePicker } from "./language-picker";
import { InfrastructurePage } from "./international-pages";
import { ModelsPage, PricingPage } from "./model-pages";
import {
  INTERNATIONAL_SECTIONS,
  internationalPath,
  type InternationalLanguage,
  type InternationalSection,
} from "../lib/languages";
import { COMPANY_SOURCES } from "../lib/company";

type Props = {
  language: InternationalLanguage;
  section: InternationalSection;
};
type Copy = (typeof INTERNATIONAL_CONTENT)[InternationalLanguage];

/** Page behind each service on the company page, in the same order as the copy. */
const SERVICE_SECTIONS: InternationalSection[] = ["infrastructure", "agent-platform", "models"];

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

function Services({
  copy,
  language,
}: {
  copy: Copy;
  language: InternationalLanguage;
}) {
  return (
    <section className="intl-section" aria-labelledby="intl-services-title">
      <div className="intl-section-heading">
        <h2 id="intl-services-title">{copy.services.title}</h2>
      </div>
      <div className="intl-three-col">
        {copy.services.items.map((item, index) => (
          <article key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
            <a href={internationalPath(language, SERVICE_SECTIONS[index])}>
              {copy.nav[SERVICE_SECTIONS[index]]} <Arrow />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

function Company({
  copy,
  language,
}: {
  copy: Copy;
  language: InternationalLanguage;
}) {
  return (
    <>
      <section
        className="intl-section intl-first-section intl-company-intro"
        aria-labelledby="intl-company-title"
      >
        <div>
          <span className="intl-marker">Power Champion Investment Limited</span>
          <h2 id="intl-company-title">{copy.company.title}</h2>
        </div>
        <p>{copy.company.body}</p>
      </section>
      <Services copy={copy} language={language} />
      <section
        className="intl-section intl-three-col"
        aria-label={copy.company.title}
      >
        {copy.company.approach.map((item) => (
          <article key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </article>
        ))}
      </section>
      <section
        className="intl-section intl-company-contact"
        aria-labelledby="intl-contact-title"
      >
        <div>
          <h2 id="intl-contact-title">{copy.footer.contact}</h2>
          <address>
            <p>{copy.company.address}</p>
            <a href="mailto:info@powerchampion.org">info@powerchampion.org</a>
            <a href="tel:+886223960605">+886 2 2396 0605</a>
          </address>
        </div>
        <div className="intl-evidence">
          <h3>{copy.company.evidenceTitle}</h3>
          <p>{copy.company.evidence}</p>
          <a href={COMPANY_SOURCES[0].href}>
            {copy.company.evidenceLink}
            <Arrow />
          </a>
        </div>
      </section>
    </>
  );
}

export function InternationalSite({ language, section }: Props) {
  const copy = INTERNATIONAL_CONTENT[language];
  const page = copy.pages.company;
  return (
    <div className="international-site" lang={language}>
      <a
        className="intl-skip"
        href={section === "" || section === "agent-platform" ? "#main-content" : "#intl-main"}
      >
        {copy.skip}
      </a>
      <header className="intl-header">
        <div className="intl-header-main intl-frame">
          <a
            className="intl-brand"
            href={internationalPath(language)}
            aria-label="Power Champion"
          >
            <span className="intl-brand-symbol" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span>Power Champion</span>
          </a>
          <nav aria-label={copy.navigation}>
            {INTERNATIONAL_SECTIONS.map((item) => (
              <a
                key={item}
                href={internationalPath(language, item)}
                aria-current={item === section ? "page" : undefined}
              >
                {copy.nav[item]}
              </a>
            ))}
            <a className="intl-nav-platform" href={API_PLATFORM_LINKS.home}>
              {API_PLATFORM_COPY[language].name}
            </a>
          </nav>
          <a className="intl-header-cta" href={API_PLATFORM_LINKS.home}>
            {API_PLATFORM_COPY[language].name}
          </a>
          <LanguagePicker language={language} section={section} />
        </div>
      </header>
      {section === "" ? (
        <HomeContent language={language} />
      ) : section === "agent-platform" ? (
        <AgentPlatformContent language={language} />
      ) : section !== "company" ? (
        <main id="intl-main" className="unified-home hm-home pg" data-page={section} lang={language}>
          {section === "models" && <ModelsPage language={language} />}
          {section === "pricing" && <PricingPage language={language} contactHref="mailto:info@powerchampion.org" />}
          {section === "infrastructure" && <InfrastructurePage copy={copy} language={language} />}
        </main>
      ) : (
        <main id="intl-main" className="intl-frame" lang={language}>
          <section className="intl-hero" aria-labelledby="intl-title">
            <div className="intl-hero-copy">
              <p className="intl-marker">{page.eyebrow}</p>
              <h1 id="intl-title">{page.title}</h1>
              <p className="intl-lead">{page.description}</p>
              <div className="intl-actions">
                <a
                  className="intl-button"
                  href="mailto:info@powerchampion.org"
                >
                  {copy.actions.contact}
                  <Arrow />
                </a>
                <a
                  className="intl-button intl-secondary"
                  href={internationalPath(language, "models")}
                >
                  {copy.actions.models}
                  <Arrow />
                </a>
              </div>
            </div>
          </section>

          <Company copy={copy} language={language} />
          <section className="intl-closing">
            <h2>{copy.closing.title}</h2>
            <p>{copy.closing.body}</p>
            <div className="intl-actions">
              <a
                className="intl-button"
                href={internationalPath(language, "models")}
              >
                {copy.actions.models}
                <Arrow />
              </a>
              <a
                className="intl-button intl-secondary"
                href="mailto:info@powerchampion.org"
              >
                {copy.actions.contact}
                <Arrow />
              </a>
            </div>
          </section>
        </main>
      )}
      <footer className="intl-footer">
        <div className="intl-frame">
          <div className="intl-footer-grid">
            <div className="intl-footer-intro">
              <strong>Power Champion</strong>
              <p>{copy.footerNote}</p>
              <a href="mailto:info@powerchampion.org">
                info@powerchampion.org <Arrow />
              </a>
            </div>
            <div>
              <h2>{copy.footer.company}</h2>
              {INTERNATIONAL_SECTIONS.filter(Boolean).map((item) => (
                <a key={item} href={internationalPath(language, item)}>
                  {copy.nav[item]}
                </a>
              ))}
            </div>
            <div>
              <h2>{copy.footer.resources}</h2>
              <a href={API_PLATFORM_LINKS.home}>{API_PLATFORM_COPY[language].name}</a>
              <a href="/faq">{copy.footer.faq}</a>
              <a href="/trust">{copy.footer.trust}</a>
            </div>
          </div>
          <div className="intl-footer-bottom">
            <span>© Power Champion Investment Limited</span>
            <div>
              <a href="/privacy">{copy.footer.privacy}</a>
              <a href="/terms">{copy.footer.terms}</a>
            </div>
          </div>
          <p className="intl-language-note">{copy.legalNote}</p>
        </div>
      </footer>
    </div>
  );
}
