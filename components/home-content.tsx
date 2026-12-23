"use client";

/* Vinext uses root-relative anchors for page navigation. */

import { Fragment, useState } from "react";
import { API_PLATFORM_COPY, API_PLATFORM_LINKS, HOSTED_BASE_URL, API_PLATFORM_SAMPLE_MODELS } from "../lib/api-platform";
import { MODEL_CATALOG, type ModelDefinition } from "../lib/models";
import { DEFAULT_FEATURED_TEXT_MODEL_ID } from "../lib/featured-model";
import {
  HOME_COPY,
  type HomeCategory,
  type HomeLanguage,
} from "../lib/home-copy";
import { INTERNATIONAL_CONTENT } from "../lib/international-content";
import { internationalPath, type InternationalSection } from "../lib/languages";
import { useLocale } from "./locale-provider";
import { ModelServiceDetails } from "./platform-story";
import { HomeHero, ServiceChooser, VendorGrid } from "./home-hero";
import { PromoMotionRoot } from "./promo-motion";
import { AgentShowcase } from "./agent-showcase";

type CodeLanguage = "Python" | "cURL";
function codeSamples(prompt: string, model: string): Record<CodeLanguage, string> {
  const content = JSON.stringify(prompt);
  return {
    Python: `from openai import OpenAI\n\nclient = OpenAI(\n    base_url="${API_PLATFORM_LINKS.baseUrl}",\n    api_key="YOUR_API_KEY",\n)\n\nresponse = client.chat.completions.create(\n    model="${model}",\n    messages=[{\n        "role": "user",\n        "content": ${content},\n    }],\n)\n\nprint(response.choices[0].message.content)`,
    cURL: `curl ${API_PLATFORM_LINKS.baseUrl}/chat/completions \\\n  -H "Authorization: Bearer $POWER_CHAMPION_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d '{\n    "model": "${model}",\n    "messages": [{\n      "role": "user",\n      "content": ${content}\n    }]\n  }'`,
  };
}

function ModelRow({
  model,
  language,
}: {
  model: ModelDefinition;
  language: HomeLanguage;
}) {
  const copy = HOME_COPY[language];
  const kind = model.categories.includes("image")
    ? "image"
    : model.categories.includes("audio")
      ? "audio"
      : model.categories.includes("embedding")
        ? "embedding"
        : model.categories.includes("vision")
          ? "vision"
          : "text";
  const unit =
    kind === "image"
      ? copy.units.image
      : kind === "audio"
        ? copy.units.audio
        : copy.units.tokens;
  const description =
    language === "en"
      ? model.servingRole.en
      : INTERNATIONAL_CONTENT[language].modelDescriptions[model.id];
  return (
    <article className="hm-model" aria-label={model.name}>
      <div>
        <h3>{model.name}</h3>
        <span>{copy.cardCategories[kind]}</span>
      </div>
      <p>{description}</p>
      <p className="hm-model-price">
        <strong>US${model.inputPerMillion.toFixed(2)}</strong> <span>{unit}</span>
      </p>
      <a
        className="hm-link"
        href={`/models/${model.id}`}
        aria-label={`${copy.explore} ${model.name}`}
      >
        {copy.explore}
      </a>
    </article>
  );
}

export function HomeContent({
  language,
  featuredTextModelId = DEFAULT_FEATURED_TEXT_MODEL_ID,
}: { language?: HomeLanguage; featuredTextModelId?: string } = {}) {
  const { locale } = useLocale();
  const activeLanguage = language ?? (locale === "zh" ? "zh-Hant" : "en");
  const copy = HOME_COPY[activeLanguage];
  const platformCopy = API_PLATFORM_COPY[activeLanguage];
  const [category, setCategory] = useState<HomeCategory>("featured");
  const [codeLanguage, setCodeLanguage] = useState<CodeLanguage>("Python");
  const [sampleModel, setSampleModel] = useState<(typeof API_PLATFORM_SAMPLE_MODELS)[number]>(API_PLATFORM_SAMPLE_MODELS[0]);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">(
    "idle",
  );
  const samples = codeSamples(copy.samplePrompt, sampleModel.id);
  const categories = (Object.keys(copy.categories) as HomeCategory[]).map(
    (id) => ({ id, label: copy.categories[id] }),
  );
  // The text slot follows live status; vision, image and audio stay fixed.
  const featuredIds = [
    featuredTextModelId,
    "qwen3-vl-30b",
    "flux-schnell",
    "whisper-large-v3",
  ];
  const models = MODEL_CATALOG.filter((model) =>
    category === "featured"
      ? featuredIds.includes(model.id)
      : category === "text"
        ? model.categories.includes("reasoning")
        : category === "vision"
          ? model.categories.includes("vision")
          : category === "creative"
            ? model.categories.some((c) => c === "image" || c === "audio")
            : model.categories.includes("embedding"),
  );
  const pageHref = (section: InternationalSection) =>
    language && language !== "en"
      ? internationalPath(language, section)
      : `/${section}`;
  const openAccess = () =>
    window.dispatchEvent(new Event("powerchampion:launch-access"));
  async function copyCode() {
    try {
      await navigator.clipboard.writeText(samples[codeLanguage]);
      setCopyState("copied");
    } catch {
      setCopyState("error");
    }
  }
  return (
    <PromoMotionRoot>
      <main id="main-content" className="unified-home hm-home" lang={activeLanguage}>
        <HomeHero language={activeLanguage} />
        <VendorGrid language={activeLanguage} />
          <section
            className="hm-section hm-frame hm-developer"
            aria-labelledby="developer-title"
          >
            <div>
              <h2 id="developer-title">{copy.devTitle}</h2>
              <p className="hm-lead">{copy.devLead}</p>
              <a className="hm-button hm-button-large" href={API_PLATFORM_LINKS.signUp}>
                {platformCopy.start}
              </a>
            </div>
            <div className="hm-code">
              <div className="hm-code-models" role="group" aria-label={platformCopy.switchModel}>
                {API_PLATFORM_SAMPLE_MODELS.map((item) => (
                  <button
                    type="button"
                    key={item.id}
                    aria-pressed={sampleModel.id === item.id}
                    onClick={() => {
                      setSampleModel(item);
                      setCopyState("idle");
                    }}
                  >
                    {item.family}
                  </button>
                ))}
              </div>
              <div className="hm-code-toolbar">
                <div role="group" aria-label={copy.codeLanguage}>
                  {(["Python", "cURL"] as CodeLanguage[]).map((item) => (
                    <button
                      type="button"
                      aria-pressed={codeLanguage === item}
                      key={item}
                      onClick={() => {
                        setCodeLanguage(item);
                        setCopyState("idle");
                      }}
                    >
                      {item}
                    </button>
                  ))}
                </div>
                <button type="button" onClick={copyCode}>
                  {copyState === "copied" ? copy.copied : copy.copyCode}
                </button>
              </div>
              <pre
                role="region"
                // Keyboard focus lets Safari users scroll long code with arrow keys.
                // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
                tabIndex={0}
                aria-label={`${codeLanguage} ${copy.codeExample}`}
              >
                <code key={codeLanguage}>
                  {samples[codeLanguage].split(`"${sampleModel.id}"`).map((part, index) => (
                    <Fragment key={index}>
                      {index > 0 && <mark key={sampleModel.id} style={{ backgroundColor: sampleModel.colour }}>{`"${sampleModel.id}"`}</mark>}
                      {part}
                    </Fragment>
                  ))}
                </code>
              </pre>
              <p className="hm-code-note">
                {copyState === "error" ? copy.copyError : copy.keyNote}
              </p>
              <span role="status" className="sr-only">
                {copyState === "copied" ? copy.copySuccess : ""}
              </span>
            </div>
          </section>

        <section className="hm-gpu" aria-labelledby="infrastructure-title">
          <div className="hm-frame">
            <h2 id="infrastructure-title">{copy.infraTitle}</h2>
            <p className="hm-lead">{copy.infraLead}</p>
            <a href={pageHref("infrastructure")} className="hm-button hm-button-large">
              {copy.exploreInfrastructure}
            </a>
            <p className="hm-note">{copy.infraNote}</p>
          </div>
        </section>
          <ServiceChooser
            language={activeLanguage}
            modelsHref={pageHref("models")}
            hostedBaseUrl={HOSTED_BASE_URL}
          />
          <section
            id="models"
            className="hm-section hm-frame"
            aria-labelledby="models-title"
          >
            <div className="hm-heading">
              <h2 id="models-title">{copy.modelTitle}</h2>
              <p>{copy.modelLead}</p>
            </div>
            <div className="hm-filter" role="group" aria-label={copy.filterModels}>
              {categories.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={category === item.id}
                  onClick={() => setCategory(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div className="hm-models" aria-live="polite" aria-atomic="true">
              {models.map((model) => (
                <ModelRow key={`${category}-${model.id}`} model={model} language={activeLanguage} />
              ))}
            </div>
            <div className="hm-models-foot">
              <a className="hm-link" href={pageHref("models")}>
                {copy.allModels.replace("{count}", String(MODEL_CATALOG.length))}
              </a>
              <a className="hm-link" href="/docs">
                {copy.docs}
              </a>
              <a className="hm-link" href="/status">
                {copy.checkStatus}
              </a>
              <span>{copy.modelRates}</span>
            </div>
            {activeLanguage !== "en" && activeLanguage !== "zh-Hant" && (
              <p className="hm-note">{copy.workspaceNote}</p>
            )}
          </section>
          <ModelServiceDetails language={activeLanguage} />
        <AgentShowcase language={activeLanguage} />
          <section
            className="hm-section hm-frame hm-split"
            aria-labelledby="company-title"
          >
            <h2 id="company-title">{copy.companyTitle}</h2>
            <div>
              <p className="hm-company-lead">{copy.companyLead}</p>
              <div className="hm-actions">
                <a className="hm-link" href={pageHref("company")}>
                  {copy.meet}
                </a>
                <a className="hm-link" href="/contact">
                  {copy.project}
                </a>
              </div>
            </div>
          </section>
          <section
            className="hm-section hm-frame hm-split"
            aria-labelledby="faq-title"
          >
            <div>
              <h2 id="faq-title">{copy.faqTitle}</h2>
              <a className="hm-link" href="/faq">
                {copy.moreFaq}
              </a>
            </div>
            <div className="hm-faq">
              {copy.faqs.map(([question, answer]) => (
                <details key={question}>
                  <summary>{question}</summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </section>

        <section className="hm-cta" aria-labelledby="cta-title">
          <div className="hm-frame">
            <h2 id="cta-title">{copy.ctaTitle}</h2>
            <div className="hm-actions">
              <a className="hm-button hm-button-large" href={API_PLATFORM_LINKS.signUp}>
                {platformCopy.start}
              </a>
              <a className="hm-button hm-button-large hm-button-outline" href={API_PLATFORM_LINKS.home}>
                {platformCopy.open}
              </a>
              <button
                type="button"
                className="hm-link"
                onClick={openAccess}
              >
                {copy.access}
              </button>
              <a className="hm-link" href="/contact">
                {copy.talk}
              </a>
            </div>
          </div>
        </section>
      </main>
    </PromoMotionRoot>
  );
}
