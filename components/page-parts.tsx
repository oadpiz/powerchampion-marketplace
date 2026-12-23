import type { ReactNode } from "react";
import { API_PLATFORM_COPY } from "../lib/api-platform";
import type { HomeLanguage } from "../lib/home-copy";
import { HeroLight, type LightTone } from "./hero-light";

/**
 * The homepage light opens into eight bands. Each inner page carries one stretch of that
 * spectrum; the model catalog, which covers every kind of model, shows all of it.
 */
export const PAGE_TONES = {
  pricing: [[0.08, 0.84, 0.6], [0.1, 0.42, 1]],
  infrastructure: [[1, 0.7, 0.16], [1, 0.2, 0.2]],
  agents: [[1, 0.28, 0.58], [0.42, 0.28, 1]],
} satisfies Record<string, LightTone>;

/** Keeps Chinese and Japanese headings from breaking inside a phrase when a line can end at its comma. */
export function Phrases({ text }: { text: string }) {
  const parts = text.split(/(?<=[，、：])/);
  if (parts.length === 1) return <span className="pg-phrase">{text}</span>;
  return <>{parts.map((part) => <span className="pg-phrase" key={part}>{part}</span>)}</>;
}

/** Opening of an inner page. `children` sits beside the words on wide screens. */
export function PageHero({
  id,
  language,
  title,
  lead,
  tone,
  paused,
  actions,
  note,
  children,
}: {
  id: string;
  language: HomeLanguage;
  title: ReactNode;
  lead: string;
  tone?: LightTone;
  paused?: boolean;
  actions?: ReactNode;
  note?: ReactNode;
  children?: ReactNode;
}) {
  const labels = API_PLATFORM_COPY[language];
  return (
    <section
      className="hm-hero pg-hero"
      aria-labelledby={id}
      data-language={language}
      data-aside={children ? "true" : undefined}
      data-lit={tone ? "true" : undefined}
    >
      <div className="hm-frame pg-hero-frame">
        <div className="pg-hero-copy">
          <h1 id={id}>{typeof title === "string" ? <Phrases text={title} /> : title}</h1>
          <p className="hm-hero-lead">{lead}</p>
          {actions && <div className="hm-actions">{actions}</div>}
          {note && <div className="pg-hero-note">{note}</div>}
        </div>
        {children}
      </div>
      {tone && <HeroLight pause={labels.pause} play={labels.play} tone={tone} late={Boolean(children)} paused={paused} />}
    </section>
  );
}

export function PageHeading({ id, title, lead }: { id: string; title: string; lead?: string }) {
  return (
    <div className={lead ? "hm-heading" : "hm-heading pg-heading-wide"}>
      <h2 id={id}><Phrases text={title} /></h2>
      {lead && <p>{lead}</p>}
    </div>
  );
}

/** A real sequence, so the steps carry numbers. */
export function PageSteps({ steps }: { steps: { title: string; body: string }[] }) {
  return (
    <ol className="pg-steps" data-count={steps.length}>
      {steps.map((step) => (
        <li key={step.title}>
          <h3>{step.title}</h3>
          <p>{step.body}</p>
        </li>
      ))}
    </ol>
  );
}

export function PageClosing({ id, title, lead, children }: { id: string; title: string; lead?: string; children: ReactNode }) {
  return (
    <section className="hm-cta pg-closing" aria-labelledby={id}>
      <div className="hm-frame">
        <h2 id={id}><Phrases text={title} /></h2>
        {lead && <p>{lead}</p>}
        <div className="hm-actions">{children}</div>
      </div>
    </section>
  );
}
