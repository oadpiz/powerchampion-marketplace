/* The localized GPU page. Links load a new document (see international-site). */
import { INTERNATIONAL_CONTENT } from "../lib/international-content";
import { internationalPath, type InternationalLanguage } from "../lib/languages";
import { HgxBoard } from "./hgx-board";
import { PAGE_TONES, PageClosing, PageHeading, PageHero, PageSteps, Phrases } from "./page-parts";

type Copy = (typeof INTERNATIONAL_CONTENT)[InternationalLanguage];
type PageProps = { copy: Copy; language: InternationalLanguage };
const EMAIL = "mailto:info@powerchampion.org";

export function InfrastructurePage({ copy, language }: PageProps) {
  const page = copy.pages.infrastructure;
  const text = copy.infrastructure;
  return (
    <>
      <PageHero
        id="intl-title"
        language={language}
        title={page.title}
        lead={page.description}
        tone={PAGE_TONES.infrastructure}
        actions={<a className="hm-button hm-button-large" href={EMAIL}>{copy.actions.contact}</a>}
      />
      <section className="hm-section hm-frame" aria-labelledby="intl-gpu-title">
        <PageHeading id="intl-gpu-title" title={text.title} lead={text.lead} />
        <div className="pg-hardware">
          <HgxBoard />
          <ul className="pg-list">
            {text.options.map((option) => (
              <li key={option.title}>
                <h3>{option.title}</h3>
                <p>{option.body}</p>
              </li>
            ))}
          </ul>
        </div>
        <p className="hm-note">{text.note}</p>
      </section>
      <section className="hm-section hm-frame" aria-labelledby="intl-process-title">
        <PageHeading id="intl-process-title" title={text.processTitle} />
        <PageSteps steps={text.process} />
      </section>
      <section className="hm-section hm-frame hm-split" aria-labelledby="intl-brief-title">
        <div>
          <h2 id="intl-brief-title"><Phrases text={text.requirementsTitle} /></h2>
          <a className="hm-link" href={EMAIL}>{copy.actions.contact}</a>
        </div>
        <ul className="pg-list pg-list-large">
          {text.requirements.map((requirement) => <li key={requirement}>{requirement}</li>)}
        </ul>
      </section>
      <PageClosing id="intl-closing-title" title={copy.closing.title} lead={copy.closing.body}>
        <a className="hm-button hm-button-large" href={EMAIL}>{copy.actions.contact}</a>
        <a className="hm-button hm-button-large hm-button-outline" href={internationalPath(language, "models")}>{copy.actions.models}</a>
      </PageClosing>
    </>
  );
}
