/* The model and price pages, shared by every language. Accounts and prices live on the AI API platform. */
import type { CSSProperties } from "react";
import { API_PLATFORM_COPY, API_PLATFORM_LINKS, API_PLATFORM_VENDORS, vendorModelsUrl } from "../lib/api-platform";
import type { HomeLanguage } from "../lib/home-copy";
import { internationalPath } from "../lib/languages";
import { MODEL_PAGES_COPY } from "../lib/model-pages-copy";
import { PAGE_TONES, PageClosing, PageHeading, PageHero, PageSteps, Phrases } from "./page-parts";
import { VendorBrowser } from "./vendor-browser";

export function ModelsPage({ language }: { language: HomeLanguage }) {
  const copy = MODEL_PAGES_COPY[language].models;
  const platform = API_PLATFORM_COPY[language];
  const services = MODEL_PAGES_COPY[language].pricing.services;
  return (
    <>
      <PageHero id="models-title" language={language} title={copy.title} lead={copy.lead} />
      <VendorBrowser language={language} />
      <section className="hm-section hm-frame" aria-labelledby="models-steps-title">
        <PageHeading id="models-steps-title" title={copy.stepsTitle} />
        <PageSteps steps={copy.steps} />
      </section>
      <section className="hm-section hm-frame hm-split" aria-labelledby="models-own-title">
        <div>
          <h2 id="models-own-title"><Phrases text={copy.ownTitle} /></h2>
          <p className="hm-lead">{copy.ownLead}</p>
        </div>
        <ul className="pg-list">
          {copy.own.map((item, index) => (
            <li key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              <a className="hm-link" href={internationalPath(language, index === 0 ? "infrastructure" : "agent-platform")}>
                {services[index + 1].link}
              </a>
            </li>
          ))}
        </ul>
      </section>
      <PageClosing id="models-closing-title" title={copy.closingTitle}>
        <a className="hm-button hm-button-large" href={API_PLATFORM_LINKS.signUp}>{platform.start}</a>
        <a className="hm-button hm-button-large hm-button-outline" href={API_PLATFORM_LINKS.models}>{platform.seeModels}</a>
      </PageClosing>
    </>
  );
}

/** Every lab in the platform's price list. */
function PriceFinder({ language }: { language: HomeLanguage }) {
  const copy = MODEL_PAGES_COPY[language].pricing;
  return (
    <section className="pg-finder" aria-labelledby="price-finder-title">
      <h2 id="price-finder-title">{copy.findTitle}</h2>
      <ul>
        {API_PLATFORM_VENDORS.map((vendor) => (
          <li key={vendor.id}>
            <a href={vendorModelsUrl(vendor)} style={{ "--kind": vendor.colour } as CSSProperties}>{vendor.family}</a>
          </li>
        ))}
      </ul>
      <p>{copy.findNote}</p>
    </section>
  );
}

export function PricingPage({ language, contactHref }: { language: HomeLanguage; contactHref: string }) {
  const copy = MODEL_PAGES_COPY[language].pricing;
  const platform = API_PLATFORM_COPY[language];
  const serviceLinks = [
    API_PLATFORM_LINKS.models,
    internationalPath(language, "infrastructure"),
    internationalPath(language, "agent-platform"),
  ];
  return (
    <>
      <PageHero
        id="pricing-title"
        language={language}
        title={copy.title}
        lead={copy.lead}
        tone={PAGE_TONES.pricing}
        actions={
          <>
            <a className="hm-button hm-button-large" href={API_PLATFORM_LINKS.models}>{platform.prices}</a>
            <a className="hm-button hm-button-large hm-button-outline" href={contactHref}>{copy.quote}</a>
          </>
        }
      >
        <PriceFinder language={language} />
      </PageHero>
      <section className="hm-section hm-frame" aria-labelledby="services-title">
        <PageHeading id="services-title" title={copy.servicesTitle} />
        <ul className="pg-services">
          {copy.services.map((service, index) => (
            <li key={service.title}>
              <h3>{service.title}</h3>
              <strong>{service.terms}</strong>
              <p>{service.body}</p>
              <a className="hm-link" href={serviceLinks[index]}>{service.link}</a>
            </li>
          ))}
        </ul>
      </section>
      <section className="hm-section hm-frame" aria-labelledby="brief-title">
        <PageHeading id="brief-title" title={copy.briefTitle} lead={copy.briefLead} />
        <div className="pg-briefs">
          {copy.briefs.map((brief) => (
            <div key={brief.title}>
              <h3>{brief.title}</h3>
              <ul className="pg-list pg-list-large">{brief.items.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>
      <section className="hm-section hm-frame hm-split" aria-labelledby="pricing-faq-title">
        <h2 id="pricing-faq-title"><Phrases text={copy.faqTitle} /></h2>
        <div className="hm-faq">
          {copy.faqs.map((item) => (
            <details key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>
      <PageClosing id="pricing-closing-title" title={copy.closingTitle} lead={copy.closingLead}>
        <a className="hm-button hm-button-large" href={contactHref}>{copy.quote}</a>
        <a className="hm-button hm-button-large hm-button-outline" href={API_PLATFORM_LINKS.models}>{platform.prices}</a>
      </PageClosing>
    </>
  );
}
