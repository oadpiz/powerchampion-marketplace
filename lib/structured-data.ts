/** Schema.org descriptions of content that already exists on the page. */
import type { ModelDefinition } from "./models";
import { SITE_ORIGIN } from "./seo";

export type FaqSource = { question: string; answer: string };

/** FAQPage for questions that are visible on that same page, in that page's language. */
export function faqPageJsonLd(path: string, entries: readonly FaqSource[]) {
  const url = new URL(path, SITE_ORIGIN).href;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    url,
    mainEntity: entries.map((entry) => ({
      "@type": "Question",
      name: entry.question,
      acceptedAnswer: { "@type": "Answer", text: entry.answer },
    })),
  };
}

/** Published catalog rate for one model, stated in the unit it is billed in. */
function offer(model: ModelDefinition) {
  const perImage = model.categories.includes("image");
  const perMinute = model.categories.includes("audio");
  const perSecond = model.categories.includes("video");
  const unitText = perImage
    ? "image"
    : perMinute
      ? "minute of audio"
      : perSecond
        ? "second of video"
        : "1M input tokens";
  return {
    "@type": "Offer",
    url: `${SITE_ORIGIN}/models/${model.id}`,
    availability: `https://schema.org/${model.available ? "InStock" : "OutOfStock"}`,
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price: model.inputPerMillion.toFixed(2),
      priceCurrency: "USD",
      unitText,
      // Published catalog rate, not a quote or a live billing reading.
      valueAddedTaxIncluded: false,
    },
  };
}

/** The hosted model API as a described service, with its published input rate. */
export function modelServiceJsonLd(model: ModelDefinition) {
  const url = `${SITE_ORIGIN}/models/${model.id}`;
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${url}#model`,
    name: `${model.name} API`,
    description: model.servingRole.en,
    category: "Model API",
    url,
    brand: { "@type": "Brand", name: "Power Champion" },
    offers: offer(model),
    additionalProperty: [
      { "@type": "PropertyValue", name: "Model ID", value: model.modelId },
      { "@type": "PropertyValue", name: "Context window", value: model.context },
      { "@type": "PropertyValue", name: "Maximum output", value: model.maxOutput },
    ],
  };
}

/** Home > page, for a section one level below a homepage. */
export function breadcrumbJsonLd(home: string, path: string, name: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Power Champion", item: new URL(home, SITE_ORIGIN).href },
      { "@type": "ListItem", position: 2, name, item: new URL(path, SITE_ORIGIN).href },
    ],
  };
}

/** Search description for one model page: its role plus the published rate. */
export function modelDescription(model: ModelDefinition) {
  const { priceSpecification: { price, unitText } } = offer(model);
  return `${model.name} API on Power Champion. ${model.servingRole.en.replace(/\.?$/, ".")} From US$${price} per ${unitText}, OpenAI-compatible, prepaid with no subscription.`;
}
