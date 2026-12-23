"use client";

import { useState } from "react";
import { agentPlatformCopy } from "../lib/agent-platform-copy";
import type { HomeLanguage } from "../lib/home-copy";
import { AgentShowcase } from "./agent-showcase";
import { PAGE_TONES, PageClosing, PageHeading, PageHero, PageSteps, Phrases } from "./page-parts";
import { PromoMotionRoot, usePromoMotion } from "./promo-motion";

const fileTypes = ["TXT", "MD", "CSV", "JSON", "DOCX"];

/** The request, the material that goes in, and the document that comes out. */
function Deliverable({ language, paused, onToggle }: { language: HomeLanguage; paused: boolean; onToggle: () => void }) {
  const page = agentPlatformCopy[language];
  const copy = page.heroVisual;
  const { canAnimate } = usePromoMotion();
  return (
    <figure className="pg-deliverable" data-illustration-playing={canAnimate ? "true" : "false"}>
      <div className="pg-ask">
        <p>{copy.brief}</p>
        <span>{copy.material}</span>
      </div>
      <div className="pg-paper">
        <strong>{copy.deliverable}</strong>
        <ul>
          {copy.sections.map((section) => (
            <li key={section.title}>
              <b>{section.title}</b>
              <span>{section.body}</span>
            </li>
          ))}
        </ul>
        <p>{copy.filename}</p>
      </div>
      <figcaption>
        <span>{copy.label}</span>
        <button type="button" onClick={onToggle}>{paused ? page.resume : page.pause}</button>
      </figcaption>
    </figure>
  );
}

export function AgentPlatformContent({ language = "en" }: { language?: HomeLanguage }) {
  const [paused, setPaused] = useState(false);
  const copy = agentPlatformCopy[language];
  return (
    <PromoMotionRoot paused={paused}>
      <main id="main-content" className="unified-home hm-home pg" data-page="agent-platform" lang={language} data-language={language}>
        <PageHero
          id="agent-platform-title"
          language={language}
          title={<><span className="pg-phrase">{copy.title[0]}</span> <span className="pg-phrase">{copy.title[1]}</span></>}
          lead={copy.lead}
          tone={PAGE_TONES.agents}
          paused={paused}
          actions={
            <>
              <a className="hm-button hm-button-large" href="/contact">{copy.contactCta}</a>
              <a className="hm-button hm-button-large hm-button-outline" href="#agent-deliverables">{copy.previewCta}</a>
            </>
          }
        >
          <Deliverable language={language} paused={paused} onToggle={() => setPaused((value) => !value)} />
        </PageHero>

        <section className="hm-section hm-frame" id="agent-deliverables" aria-labelledby="agent-outcomes-title">
          <PageHeading id="agent-outcomes-title" title={copy.outcomesTitle} lead={copy.outcomesLead} />
          <div className="pg-outcomes">
            {copy.outcomes.map((item) => (
              <article key={item.title}>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.benefit}</p>
                </div>
                <dl>
                  <div>
                    <dt>{copy.inputLabel}</dt>
                    <dd>{item.input}</dd>
                  </div>
                  <div className="pg-outcome-result">
                    <dt>{copy.outputLabel}</dt>
                    <dd>{item.output}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </section>

        <AgentShowcase language={language} />

        <section className="hm-section hm-frame hm-split" aria-labelledby="agent-capabilities-title">
          <div className="pg-sticky">
            <h2 id="agent-capabilities-title"><Phrases text={copy.capabilitiesTitle} /></h2>
            <p className="hm-lead">{copy.capabilitiesLead}</p>
          </div>
          <ul className="pg-list">
            {copy.capabilities.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="hm-section hm-frame pg-files" aria-labelledby="agent-files-title">
          <ul aria-label={copy.fileLabel}>{fileTypes.map((type) => <li key={type}>{type}</li>)}</ul>
          <div>
            <h3 id="agent-files-title">{copy.fileLabel}</h3>
            <p>{copy.fileNote}</p>
          </div>
        </section>

        <section className="hm-section hm-frame" aria-labelledby="agent-workflow-title">
          <PageHeading id="agent-workflow-title" title={copy.workflowTitle} />
          <PageSteps steps={copy.workflow} />
        </section>

        <section className="hm-section hm-frame hm-split" id="agent-service" aria-labelledby="agent-service-title">
          <div>
            <h2 id="agent-service-title"><Phrases text={copy.serviceTitle} /></h2>
            <p className="hm-lead">{copy.serviceLead}</p>
          </div>
          <div>
            <ul className="pg-list pg-list-large">{copy.serviceItems.map((item) => <li key={item}>{item}</li>)}</ul>
            <p className="hm-note">{copy.serviceNote}</p>
            <a className="hm-link" href="/contact">{copy.contactCta}</a>
          </div>
        </section>

        <section className="hm-section hm-frame hm-split" aria-labelledby="agent-faq-title">
          <h2 id="agent-faq-title"><Phrases text={copy.faqTitle} /></h2>
          <div className="hm-faq">
            {copy.faqs.map((item) => (
              <details key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <PageClosing id="agent-closing-title" title={copy.closingTitle} lead={copy.closingLead}>
          <a className="hm-button hm-button-large" href="/contact">{copy.contactCta}</a>
        </PageClosing>
      </main>
    </PromoMotionRoot>
  );
}
