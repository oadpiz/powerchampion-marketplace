"use client";

import { useState } from "react";
import { MODEL_CATALOG } from "../lib/models";
import { CREDIT_PACKS, calculateUsageCost } from "../lib/pricing";
import { internationalPath } from "../lib/languages";
import { PLATFORM_STORY_COPY, type StoryLanguage } from "../lib/platform-story-copy";
import { useLocale } from "./locale-provider";
import { openLaunchAccess } from "./demo-checkout";

/** Homepage explanation of prepaid credit for the models hosted on this site. */
export function ModelServiceDetails({ language }: { language?: StoryLanguage } = {}) {
  const { locale } = useLocale();
  const activeLanguage = language ?? (locale === "zh" ? "zh-Hant" : "en");
  const copy = PLATFORM_STORY_COPY[activeLanguage];
  const starter = CREDIT_PACKS.find((pack) => pack.id === "starter")!;
  const [estimateId, setEstimateId] = useState("glm-5.2-fp8");
  const estimateModels = MODEL_CATALOG.filter(
    (model) => model.id === "glm-5.2-fp8" || model.id === "qwen3-vl-30b",
  );
  const model = estimateModels.find((item) => item.id === estimateId)!;
  const cost = calculateUsageCost(1_000_000, 250_000, model);

  return (
    <section
      className="hm-section hm-frame"
      aria-labelledby="model-service-title"
      lang={activeLanguage}
    >
      <div className="hm-heading">
        <h2 id="model-service-title">{copy.serviceHeading}</h2>
        <p>{copy.serviceAside}</p>
      </div>
      <div className="hm-service">
        <div>
          <ul className="hm-inclusions">
            {copy.inclusions.map(([title, detail]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{detail}</p>
              </li>
            ))}
          </ul>
          <div className="hm-actions">
            <button type="button" className="hm-button" onClick={() => openLaunchAccess()}>
              {copy.requestAccess}
            </button>
            <a className="hm-link" href={internationalPath(activeLanguage, "pricing")}>
              {copy.pricingLink}
            </a>
          </div>
        </div>
        <div className="hm-estimate">
          <div className="hm-estimate-credit">
            <span>{copy.starterPack}</span>
            <strong>US${starter.price}</strong>
            <p>{copy.creditAmount.replace("{amount}", starter.credit.toFixed(2))}</p>
          </div>
          <label>
            {copy.selectModel}
            <select value={estimateId} onChange={(event) => setEstimateId(event.target.value)}>
              {estimateModels.map((item) => (
                <option value={item.id} key={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </label>
          <dl>
            <div>
              <dt>{copy.inputTokens}</dt>
              <dd>US${model.inputPerMillion.toFixed(2)}</dd>
            </div>
            <div>
              <dt>{copy.outputTokens}</dt>
              <dd>US${(model.outputPerMillion * 0.25).toFixed(2)}</dd>
            </div>
            <div className="hm-estimate-total">
              <dt>{copy.exampleCost}</dt>
              <dd aria-live="polite">US${cost.toFixed(2)}</dd>
            </div>
          </dl>
          <p className="hm-note">{copy.exampleNote}</p>
          <a className="hm-link" href="/console">{copy.checkBalance}</a>
        </div>
      </div>
      <div className="hm-steps">
        <h3>{copy.gettingStarted}</h3>
        <ol>
          {copy.steps.map(([title, detail]) => (
            <li key={title}>
              <strong>{title}</strong>
              <p>{detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
