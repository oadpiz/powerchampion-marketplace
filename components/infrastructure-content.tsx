"use client";

import { useState } from "react";
import { SERVICE_CONTENT } from "../lib/service-content";
import { COMPANY_CONTENT, COMPANY_SOURCES } from "../lib/company";
import { API_PLATFORM_COPY, API_PLATFORM_LINKS } from "../lib/api-platform";
import { TRUST_CONTENT } from "../lib/trust";
import { HgxBoard } from "./hgx-board";
import { useLocale } from "./locale-provider";
import { PAGE_TONES, PageClosing, PageHeading, PageHero, PageSteps } from "./page-parts";

export function InfrastructureContent() {
  const { locale } = useLocale();
  const en = locale === "en";
  const company = COMPANY_CONTENT[locale];
  const service = SERVICE_CONTENT[locale];
  const infrastructure = service.infrastructure;
  const platformRows = [service.nextGenerationPlatform, ...company.gpuPlatforms.rows];
  const [workloadIndex, setWorkloadIndex] = useState(0);
  const workload = infrastructure.workloads[workloadIndex];
  const trust = TRUST_CONTENT[locale];
  const source = COMPANY_SOURCES[0];

  return (
    <main className="unified-home hm-home pg" data-page="infrastructure" id="main-content" lang={en ? "en" : "zh-Hant"}>
      <PageHero
        id="infrastructure-title"
        language={en ? "en" : "zh-Hant"}
        title={infrastructure.title}
        lead={infrastructure.lead}
        tone={PAGE_TONES.infrastructure}
        actions={
          <>
            <a className="hm-button hm-button-large" href="/contact">{en ? "Discuss infrastructure" : "討論基礎設施"}</a>
            <a className="hm-button hm-button-large hm-button-outline" href="#infrastructure-workloads-title">{en ? "Explore your workload" : "探索工作負載"}</a>
          </>
        }
      />

      <section aria-labelledby="infrastructure-platforms-title" className="hm-section hm-frame">
        <PageHeading id="infrastructure-platforms-title" title={infrastructure.overviewTitle} lead={infrastructure.overviewLead} />
        <div className="pg-hardware">
          <HgxBoard />
          <ul className="pg-list">
            {company.deploymentModels.items.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </li>
            ))}
          </ul>
        </div>
        <table className="hm-compare pg-platforms">
          <thead><tr>
            <th scope="col">{company.gpuPlatforms.headers.category}</th>
            <th scope="col">{company.gpuPlatforms.headers.platform}</th>
            <th scope="col">{company.gpuPlatforms.headers.useCase}</th>
          </tr></thead>
          <tbody>{platformRows.map((row) => <tr key={row.platform}>
            <th scope="row">{row.category}</th>
            <td data-column={company.gpuPlatforms.headers.platform}>{row.platform}</td>
            <td data-column={company.gpuPlatforms.headers.useCase}>{row.useCase}</td>
          </tr>)}</tbody>
        </table>
        <p className="hm-note">{infrastructure.overviewNote}</p>
      </section>

      <section aria-labelledby="infrastructure-workloads-title" className="hm-section hm-frame">
        <PageHeading id="infrastructure-workloads-title" title={infrastructure.workloadTitle} lead={infrastructure.workloadHint} />
        <div className="pg-planner">
          <div role="group" aria-labelledby="infrastructure-workloads-title">
            {infrastructure.workloads.map((item, index) => <button
              aria-controls="infrastructure-workload-details"
              aria-pressed={workloadIndex === index}
              key={item.title}
              onClick={() => setWorkloadIndex(index)}
              type="button"
            >{item.title}</button>)}
          </div>
          <div aria-live="polite" id="infrastructure-workload-details">
            <div key={workloadIndex}>
              <p className="pg-planner-lead">{workload.description}</p>
              <h3>{infrastructure.questionsTitle}</h3>
              <ul>{workload.questions.map((question) => <li key={question}>{question}</li>)}</ul>
              <a className="hm-link" href="/contact">{en ? "Discuss this workload" : "討論此工作負載"}</a>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="infrastructure-process-title" className="hm-section hm-frame">
        <PageHeading id="infrastructure-process-title" title={infrastructure.processTitle} lead={infrastructure.processLead} />
        <PageSteps steps={infrastructure.process.map((step) => ({ title: step.title, body: step.description }))} />
      </section>

      <section aria-labelledby="deployment-inputs-title" className="hm-section hm-frame hm-split">
        <div className="pg-sticky">
          <h2 id="deployment-inputs-title">{trust.infrastructure.checklistTitle}</h2>
          <p className="hm-lead">{infrastructure.inputLead}</p>
          <a className="hm-link" href="/contact">{trust.deploymentReview}</a>
        </div>
        <dl className="pg-list">
          {trust.infrastructure.checklist.map((item, index) => <div key={item}>
            <dt>{item}</dt><dd>{infrastructure.inputs[index]}</dd>
          </div>)}
        </dl>
      </section>

      <section aria-labelledby="capacity-context-title" className="hm-section hm-frame hm-split">
        <div>
          <h2 id="capacity-context-title">{company.capacity.title}</h2>
          <p className="hm-lead">{infrastructure.evidenceLead}</p>
        </div>
        <div className="pg-capacity">
          <p>{company.capacity.initialLabel}</p>
          <strong>{company.capacity.initialMw}</strong>
          <p>{trust.infrastructure.capacityStage}</p>
          <div className="hm-actions">
            <a className="hm-link" href={source.href} rel="noreferrer" target="_blank">{source.copy[locale].kind}</a>
            <a className="hm-link" href="/company">{en ? "Company sources & disclosures" : "公司資料來源與揭露"}</a>
          </div>
          <p className="hm-note">{company.capacity.qualification}</p>
        </div>
      </section>

      <PageClosing id="infrastructure-closing-title" title={en ? "Bring us the workload" : "把你的工作負載告訴我們"}>
        <a className="hm-button hm-button-large" href="/contact">{en ? "Contact the team" : "聯絡團隊"}</a>
        <a className="hm-button hm-button-large hm-button-outline" href={API_PLATFORM_LINKS.home}>{API_PLATFORM_COPY[en ? "en" : "zh-Hant"].open}</a>
      </PageClosing>
    </main>
  );
}
