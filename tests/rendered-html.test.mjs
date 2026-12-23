import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function request(pathname, host = "localhost", forwardedHost, origin = "http://localhost") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(new URL(pathname, origin), {
      headers: {
        accept: "text/html",
        host,
        ...(forwardedHost === undefined ? {} : { "x-forwarded-host": forwardedHost }),
      },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

async function render(pathname, host = "localhost", forwardedHost) {
  return request(pathname, host, forwardedHost);
}

const routeMetadata = {
  "/": {
    title: "AI Model API Platform: Claude, GPT, Gemini | Power Champion",
    description: "Use Claude, GPT, Gemini and DeepSeek through one OpenAI-compatible API and pay for what you use. We also plan dedicated NVIDIA GPUs and build custom AI agents."
  },
  "/agent-platform": {
    title: "AI Agents for Reports, Analysis & Action Lists | Power Champion",
    description: "Custom AI agents that turn CSV data, proposals and meeting notes into editable Word reports, decision briefs and action lists, built around your team's workflow."
  },
  "/models": {
    title: "Claude, GPT, Gemini and DeepSeek Models on One API | Power Champion",
    description: "Browse Claude, GPT, Gemini, DeepSeek, Kimi, GLM, MiniMax and Seedance models on the Power Champion AI API platform, and connect with one OpenAI-compatible API."
  },
  "/pricing": {
    title: "AI Model API, GPU and Agent Pricing | Power Champion",
    description: "How Power Champion services are billed: pay-per-use model APIs with prices listed on the AI API platform, and project quotes for dedicated GPUs and custom agents."
  },
  "/infrastructure": {
    title: "Dedicated NVIDIA HGX GPU Infrastructure | Power Champion",
    description: "Explore dedicated NVIDIA HGX GPU capacity, bare-metal deployments, and infrastructure planning for model inference and training."
  },
  "/trust": {
    title: "Trust and Service Policies | Power Champion",
    description: "How this website handles data, where Power Champion's published figures come from, and which terms are confirmed in a written proposal."
  },
  "/company": {
    title: "About Power Champion: GPU Infrastructure and AI Agents",
    description: "Meet Power Champion Investment Limited in Taipei: dedicated GPU infrastructure, custom AI agents and an AI API platform for leading models."
  },
  "/contact": {
    title: "Contact Our Team | Power Champion",
    description: "Talk to the Power Champion team about dedicated GPU capacity, custom AI agents, enterprise deployment and the AI API platform."
  },
  "/faq": {
    title: "FAQ: API Keys, GPU Quotes and Custom Agents | Power Champion",
    description: "Answers about API keys and model prices, dedicated GPU quotes, custom AI agents, and how this website handles your information."
  },
  "/terms": {
    title: "Terms | Power Champion",
    description: "Read the terms governing the Power Champion website and how commercial API service terms are established."
  },
  "/privacy": {
    title: "Privacy | Power Champion",
    description: "Learn how Power Champion handles website interactions, account information, and API requests."
  },
  "/data-retention": {
    title: "Data retention | Power Champion",
    description: "How long the b300 gateway keeps usage metadata, and why prompt content is never persisted."
  }
};

const routes = [
  "/", "/agent-platform", "/models", "/pricing", "/infrastructure", "/trust",
  "/company", "/contact", "/faq", "/terms", "/privacy", "/data-retention",
];

const shellDestinations = [
  "/models", "/agent-platform", "/pricing", "/infrastructure", "/trust",
  "/company", "/contact", "/faq", "/terms", "/privacy", "/data-retention",
];

// Pages this site closed when accounts and API tools moved to the AI API platform.
const platformHome = "https://www.power-champion.ai/";
const movedPages = {
  "/register": "https://www.power-champion.ai/sign-up",
  "/account": platformHome, "/account/voice": platformHome, "/console": platformHome, "/platform": platformHome, "/playground": platformHome,
  "/integrations": platformHome, "/chat": platformHome, "/docs": platformHome, "/docs/api/chat": platformHome, "/status": platformHome,
  "/compare": "/models", "/alternative-to-openai": "/models", "/models/bge-m3": "/models", "/tasks": "/agent-platform", "/agents": "/agent-platform",
  "/agents/build": "/agent-platform", "/studio": "/", "/studio/new": "/", "/solutions": "/", "/for-ai": "/", "/llms-full.txt": "/llms.txt",
};
const closed = (path) => /^\/models\/./.test(path) || Object.keys(movedPages).some((from) => path === from || path.startsWith(`${from}/`));

function escaped(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

const inHtml = (value) => value.replace(/&/g, "&amp;");

function assertRouteUrls(html, pathname, origin) {
  const canonicalPath = pathname === "/solutions" ? "/" : pathname;
  const resolved = new URL(canonicalPath, origin);
  const expected = canonicalPath === "/" ? resolved.origin : resolved.href;
  assert.match(html, new RegExp(`<link rel="canonical" href="${escaped(expected)}"`));
  assert.match(html, new RegExp(`<meta property="og:url" content="${escaped(expected)}"`));
}

test("server-renders a complete English marketplace shell with social metadata", async () => {
  for (const pathname of routes) {
    const response = await render(pathname);
    assert.equal(response.status, 200, `${pathname} returns 200`);

    const html = await response.text();
    assert.match(html, /Power Champion/i, `${pathname} includes the shared brand`);
    for (const destination of shellDestinations) {
      assert.match(html, new RegExp(`href="${destination}"`), `${pathname} links to ${destination}`);
    }
    assert.match(html, /lang="en"/, `${pathname} defaults to English`);
    assert.match(html, new RegExp(`<title>${escaped(inHtml(routeMetadata[pathname].title))}<\\/title>`));
    assert.match(
      html,
      new RegExp(`<meta name="description" content="${escaped(inHtml(routeMetadata[pathname].description))}"`),
      `${pathname} includes its route-specific description`,
    );
    assert.doesNotMatch(html, /codex-preview|Building your site|react-loading-skeleton/i);
    assert.doesNotMatch(
      html,
      /buy now|funded account|SOC 2 certified|ISO 27001 certified|we own (?:a|the) data cent(?:re|er)|deployed 3\.1 MW/i,
    );
    // Per-route og/twitter titles match the route's own document title
    // (commit 142073d); asserting the home title on every route no longer holds.
    assert.match(
      html,
      new RegExp(`property="og:title" content="${escaped(inHtml(routeMetadata[pathname].title))}"`),
      `${pathname} og:title matches its route title`,
    );
    assert.match(html, /property="og:image:width" content="1200"/);
    assert.match(html, /property="og:image:height" content="630"/);
    assert.match(
      html,
      new RegExp(`name="twitter:title" content="${escaped(inHtml(routeMetadata[pathname].title))}"`),
      `${pathname} twitter:title matches its route title`,
    );
    assert.match(html, /rel="shortcut icon" href="\/favicon\.png"/);
    assert.match(html, /rel="icon" href="\/favicon\.png"/);
    assert.doesNotMatch(html, /Explore leading open AI models with one API and one prepaid balance\./);
    assert.match(html, /property="og:image" content="https:\/\/powerchampion\.ai\/og-(?:platform|agents)\.png\?v=[0-9a-f]{8}"/);
    assert.match(html, /name="twitter:card" content="summary_large_image"/);
    assertRouteUrls(html, pathname, "https://powerchampion.ai");
  }

  const publicResponse = await render("/", "marketplace.example");
  const publicHtml = await publicResponse.text();
  assert.match(
    publicHtml,
    /property="og:image" content="https:\/\/powerchampion\.ai\/og-platform\.png\?v=[0-9a-f]{8}"/,
  );
});

test("redirects the browser compatibility favicon to the published PNG", async () => {
  const response = await request("/favicon.ico");

  assert.equal(response.status, 308);
  assert.equal(response.headers.get("location"), "http://localhost/favicon.png");
});

test("redirects legacy Simplified Chinese routes to matching Traditional Chinese pages", async () => {
  for (const [source, target] of [["/zh-Hans", "/zh-Hant"], ["/zh-Hans/models", "/zh-Hant/models"], ["/zh-Hans/agent-platform", "/zh-Hant/agent-platform"]]) {
    const response = await request(source, "powerchampion.ai", undefined, "https://powerchampion.ai");
    assert.equal(response.status, 308, source);
    assert.equal(response.headers.get("location"), target, source);
  }
  const tracking = await request(
    "/zh-Hans/pricing?utm_source=review&tag=one&tag=two",
    "powerchampion.ai",
    undefined,
    "https://powerchampion.ai",
  );
  assert.equal(tracking.status, 308);
  assert.equal(
    tracking.headers.get("location"),
    "/zh-Hant/pricing?utm_source=review&tag=one&tag=two",
  );
});

test("keeps canonical URLs fixed and prevents preview and private-page indexing", async () => {
  for (const host of ["localhost:3010", "preview.example", "powerchampion.ai", "market place.example"]) {
    const response = await request("/models", host, "powerchampion.ai");
    const html = await response.text();
    assertRouteUrls(html, "/models", "https://powerchampion.ai");
    assert.match(html, /name="robots" content="noindex, nofollow"/);
    assert.equal(response.headers.get("X-Robots-Tag"), "noindex, nofollow");
  }
  const production = await request("/models", "powerchampion.ai", undefined, "https://powerchampion.ai");
  const productionHtml = await production.text();
  assert.equal(production.headers.get("X-Robots-Tag"), null);
  assert.match(productionHtml, /name="robots" content="index, follow"/);
  assertRouteUrls(productionHtml, "/models", "https://powerchampion.ai");

  for (const path of ["/admin", "/admin/security", "/login"]) {
    const response = await request(path, "powerchampion.ai", undefined, "https://powerchampion.ai");
    assert.equal(response.headers.get("X-Robots-Tag"), "noindex, nofollow", path);
    assert.match(await response.text(), /name="robots" content="noindex, nofollow"/, path);
  }
});

test("gives each heading font an address that changes with its contents", async () => {
  const styles = await readFile(new URL("../app/refresh.css", import.meta.url), "utf8");
  for (const language of ["zh-Hant", "ja", "ko"]) {
    const font = await readFile(new URL(`../public/fonts/heading-${language}.woff2`, import.meta.url));
    const version = createHash("sha256").update(font).digest("hex").slice(0, 8);
    assert.ok(styles.includes(`/fonts/heading-${language}.woff2?v=${version}`), language);
  }
});

test("sends closed pages to their new home and keeps administration open", async () => {
  for (const [path, target] of Object.entries(movedPages)) {
    for (const variant of path.includes(".") ? [path] : [path, `${path}.rsc`, `${path}?utm=x`]) {
      const response = await request(variant, "powerchampion.ai", undefined, "https://powerchampion.ai");
      assert.equal(response.status, 301, variant);
      assert.equal(response.headers.get("location"), target, variant);
    }
  }
  for (const path of ["/admin", "/admin/keys", "/login", "/models", "/zh-Hant/models"]) assert.equal((await render(path)).status, 200, path);
  // The portal still answers administrators; customers can no longer register through this site.
  assert.equal((await api("/api/portal/auth/register", { method: "POST", body: "{}", headers: { "content-type": "application/json", origin: "http://localhost" } })).status, 404);
});

test("no public page links to a closed page, the old API host or administration", async () => {
  const queue = [...routes, "/zh-Hant", "/ja", "/ko", "/not-a-page"];
  const seen = new Set();
  const offenders = [];
  while (queue.length && seen.size < 200) {
    const path = queue.shift();
    if (seen.has(path)) continue;
    seen.add(path);
    const response = await render(path);
    assert.equal(response.status, path === "/not-a-page" ? 404 : 200, path);
    const html = await response.text();
    assert.doesNotMatch(html.replace(/<script[\s\S]*?<\/script>/g, ""), path.endsWith("privacy") || path.endsWith("terms") || path.endsWith("data-retention") ? /$^/ : /b300\.powerchampion/, path);
    for (const [, href] of html.matchAll(/<a[^>]* href="([^"]*)"/g)) {
      const url = new URL(href.replace(/&amp;/g, "&"), "http://localhost");
      if (url.hostname === "b300.powerchampion.ai") offenders.push(`${path} -> ${href}`);
      if (url.origin !== "http://localhost" && url.hostname !== "powerchampion.ai") continue;
      if (closed(url.pathname) || /^\/(?:admin|login)(?:\/|$)/.test(url.pathname)) offenders.push(`${path} -> ${href}`);
      else if (!/\.[a-z0-9]{2,5}$/i.test(url.pathname) && !seen.has(url.pathname)) queue.push(url.pathname);
    }
  }
  assert.deepEqual(offenders, []);
  console.log(`link crawl: ${seen.size} pages`);
});

test("measures public pages only, and only when the operator turns it on", async () => {
  const token = "0123456789abcdef0123456789abcdef";
  const beacon = /static\.cloudflareinsights\.com\/beacon\.min\.js/;
  const off = await (await request("/models", "powerchampion.ai", undefined, "https://powerchampion.ai")).text();
  assert.doesNotMatch(off, beacon, "no beacon without an operator token");

  process.env.WEB_ANALYTICS_TOKEN = token;
  try {
    const publicPage = await (await request("/models", "powerchampion.ai", undefined, "https://powerchampion.ai")).text();
    assert.match(publicPage, beacon);
    assert.match(publicPage, /data-cf-beacon=/);
    assert.ok(publicPage.includes(token), "the beacon carries the operator's site token");
    for (const path of ["/admin", "/login"]) {
      const privatePage = await (await request(path, "powerchampion.ai", undefined, "https://powerchampion.ai")).text();
      assert.doesNotMatch(privatePage, beacon, `${path} is not measured`);
    }
    const preview = await (await request("/models", "preview.example")).text();
    assert.doesNotMatch(preview, beacon, "preview deployments are not measured");
  } finally {
    delete process.env.WEB_ANALYTICS_TOKEN;
  }
});

test("describes the questions each page renders, in that page's language", async () => {
  for (const [path, expected] of [["/", "en"], ["/ja", "ja"], ["/faq", "en"]]) {
    const html = await (await render(path)).text();
    const structured = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].flatMap((match) => JSON.parse(match[1]));
    const faq = structured.find((entry) => entry["@type"] === "FAQPage");
    assert.ok(faq, `${path} publishes an FAQPage`);
    assert.ok(faq.mainEntity.length >= 4, `${path} lists its questions`);
    for (const question of faq.mainEntity) {
      assert.equal(question["@type"], "Question");
      assert.ok(question.acceptedAnswer.text.length > 20, `${path} answers ${question.name}`);
      assert.ok(html.includes(question.name.replace(/&/g, "&amp;")), `${path} renders the question it describes`);
    }
    if (expected === "ja") assert.ok(/[ぁ-んァ-ン一-龯]/.test(faq.mainEntity[0].name), "the Japanese page describes Japanese questions");
  }
});

test("server-renders localized primary content with reciprocal search annotations", async () => {
  const markers = { "zh-Hant": /模型/, ja: /モデル/, ko: /모델/ };
  for (const [language, marker] of Object.entries(markers)) {
    for (const section of ["", "/models", "/pricing", "/infrastructure", "/company"]) {
      const path = `/${language}${section}`;
      const response = await render(path);
      assert.equal(response.status, 200, path);
      const html = await response.text();
      assert.match(html, new RegExp(`<html lang="${language}"`), path);
      assert.match(html, marker, path);
      assert.match(html, new RegExp(`<link rel="canonical" href="https://powerchampion.ai/${language}${section}"`), path);
      for (const alternate of ["en", "zh-Hant", "ja", "ko", "x-default"]) {
        const alternatePath = alternate === "en" || alternate === "x-default"
          ? section
          : `/${alternate}${section}`;
        assert.match(html, new RegExp(`<link rel="alternate" href="${escaped(`https://powerchampion.ai${alternatePath}`)}" hreflang="${alternate}"`), path);
      }
    }
  }
});

test("server-renders the full premium homepage and usable controls in all four languages", async () => {
  const homepages = [
    { path: "/", language: "en", title: "Leading models. One key.", picker: "Language: English", code: "Code language" },
    { path: "/zh-Hant", language: "zh-Hant", title: "主流模型， 一把金鑰。", picker: "語言：繁體中文", code: "程式碼語言" },
    { path: "/ja", language: "ja", title: "主要な AI モデルを、 ひとつのキーで。", picker: "言語: 日本語", code: "コードの言語" },
    { path: "/ko", language: "ko", title: "주요 AI 모델을 키 하나로.", picker: "언어: 한국어", code: "코드 언어" },
  ];
  for (const homepage of homepages) {
    const response = await render(homepage.path);
    assert.equal(response.status, 200, homepage.path);
    const html = await response.text();
    assertRouteUrls(html, homepage.path, "https://powerchampion.ai");
    assert.match(html, new RegExp(`<html lang="${homepage.language}"`), homepage.path);
    const h1 = html.match(/<h1[^>]*>(.*?)<\/h1>/s)?.[1].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    assert.equal(h1, homepage.title, homepage.path);
    assert.equal((html.match(/<h1[ >]/g) ?? []).length, 1, homepage.path);
    assert.equal((html.match(/<main[ >]/g) ?? []).length, 1, homepage.path);
    assert.match(html, new RegExp(`aria-label="${escaped(homepage.picker)}"`), homepage.path);
    for (const id of ["home-title", "vendors-title", "developer-title", "infrastructure-title", "company-title", "faq-title", "cta-title"]) {
      assert.match(html, new RegExp(`id="${id}"`), `${homepage.path} includes ${id}`);
    }
    assert.equal((html.match(/href="https:\/\/www\.power-champion\.ai\/pricing\?vendor=/g) ?? []).length, 8, `${homepage.path} links each lab to its models`);
    assert.match(html, /href="https:\/\/www\.power-champion\.ai\/sign-up"/, homepage.path);
    assert.match(html, /href="https:\/\/www\.power-champion\.ai\/sign-in"/, homepage.path);
    assert.ok((html.match(/href="https:\/\/www\.power-champion\.ai\/"/g) ?? []).length >= 3, `${homepage.path} links to the API platform from header, closing section and footer`);
    const showcase = html.match(/<section class="agent-showcase"[\s\S]*?<\/section>/)?.[0];
    assert.ok(showcase, `${homepage.path} includes the agent capability walkthrough`);
    assert.match(showcase, /data-showcase-playing="false"/, `${homepage.path} starts with a readable still`);
    assert.match(showcase, /class="agent-showcase-document"/, `${homepage.path} renders the sample deliverable without JavaScript`);
    assert.match(showcase, /href="\/contact"/, `${homepage.path} offers a project enquiry`);
    assert.doesNotMatch(showcase, /(?:opacity:0;|visibility:hidden)/, `${homepage.path} does not hide its first scene`);
    assert.match(html, new RegExp(`role="group" aria-label="${escaped(homepage.code)}"`), homepage.path);
    assert.match(html, /<button[^>]*aria-pressed="true"[^>]*>Python<\/button>/, homepage.path);
    assert.match(html, /<button[^>]*>cURL<\/button>/, homepage.path);
    assert.match(html, /<details[^>]*>.*?<summary>/s, homepage.path);
    for (const section of ["models", "pricing", "infrastructure", "company"]) {
      const destination = homepage.language === "en" ? `/${section}` : `/${homepage.language}/${section}`;
      assert.match(html, new RegExp(`href="${escaped(destination)}"`), `${homepage.path} links to ${destination}`);
    }
    assert.doesNotMatch(html, /<textarea[^>]*id="ai-prompt"/, homepage.path);
  }
});

test("publishes a four-language Agent introduction with actual FAQs and reciprocal metadata", async () => {
  for (const language of ["en", "zh-Hant", "ja", "ko"]) {
    const path = `${language === "en" ? "" : `/${language}`}/agent-platform`;
    const response = await render(path);
    assert.equal(response.status, 200, path);
    const html = await response.text();
    assert.match(html, new RegExp(`<html lang="${language}"`), path);
    assert.equal((html.match(/<h1[ >]/g) ?? []).length, 1, path);
    assert.equal((html.match(/<main[ >]/g) ?? []).length, 1, path);
    assert.match(html, /data-page="agent-platform"/, path);
    assert.match(html, /href="#agent-deliverables"/, path);
    assert.match(html, /href="\/contact"/, path);
    assert.match(html, /https:\/\/powerchampion.ai\/og-agents.png\?v=[a-f0-9]{8}/, path);
    assert.match(html, new RegExp(`<link rel="canonical" href="https://powerchampion.ai${path}"`), path);
    const schemas = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)].flatMap((match) => JSON.parse(match[1]));
    const faq = schemas.find((item) => item["@type"] === "FAQPage");
    assert.ok(faq?.mainEntity.length >= 3, path);
    assert.equal(faq.url, `https://powerchampion.ai${path}`);
    for (const question of faq.mainEntity) assert.ok(html.includes(question.name.replaceAll("&", "&amp;").replaceAll("'", "&#x27;").replaceAll('"', "&quot;")), path);
    for (const alternate of ["en", "zh-Hant", "ja", "ko", "x-default"]) {
      const target = `${alternate === "en" || alternate === "x-default" ? "" : `/${alternate}`}/agent-platform`;
      assert.match(html, new RegExp(`<link rel="alternate" href="${escaped(`https://powerchampion.ai${target}`)}" hreflang="${alternate}"`), path);
    }
  }
});

test("server-renders route-specific launch boundaries and protected facts", async () => {
  const homeHtml = await (await render("/")).text();
  assert.match(homeHtml, /href="https:\/\/www\.power-champion\.ai\/pricing"[^>]*>See models and prices/i);
  assert.match(homeHtml, /href="\/contact"[^>]*>Talk to our team/i);

  const contactHtml = await (await render("/contact")).text();
  assert.doesNotMatch(contactHtml, /<(?:input|textarea|select)[^>]+(?:card|bank|email|password|payment|billing)/i);
  assert.doesNotMatch(contactHtml, /<form[^>]+action=/i);

  const termsHtml = await (await render("/terms")).text();
  assert.match(termsHtml, /commercial terms for API usage are formed when a key is issued/i);
  const privacyHtml = await (await render("/privacy")).text();
  assert.match(privacyHtml, /forwarded through this site.{0,100}fixed Power Champion gateway/i);
  assert.match(privacyHtml, /do not save them in browser storage/i);
  assert.doesNotMatch(privacyHtml, /not transmitted to this site/i);

});

test("server-renders local-only contact without payment or personal-data fields", async () => {
  const response = await render("/contact");
  assert.equal(response.status, 200);
  const html = await response.text();

  assert.match(html, /<title>Contact Our Team \| Power Champion<\/title>/);
  assert.match(html, /<h1 id="deployment-review-title">Talk to us<\/h1>/i);
  assert.match(html, /No information is transmitted or persisted/i);
  assert.match(html, /<option value="launch-access">AI API platform<\/option>/);
  assert.doesNotMatch(html, /<form[^>]+action=/i);
  assert.match(html, /href="\/company"/);
  assert.doesNotMatch(html, /<(?:input|textarea)[^>]+(?:card|bank|email|password|payment|billing)/i);
});

test("server-renders the cited company evidence brief", async () => {
  const response = await render("/company");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /<title>About Power Champion: GPU Infrastructure and AI Agents<\/title>/);
  assert.match(html, /Approximately 3\.1 MW/);
  assert.match(html, /Approximately US\$27\.9M over the initial contract term/);
  assert.match(html, /Up to 12 MW if expansion rights are exercised/);
  assert.match(html, /Approximately US\$100M potential total contract value/);
  assert.match(html, /Publication date/);
  assert.match(html, /Registration date shown by directory/);
  assert.match(html, /July 9, 2026/);
  assert.match(html, /https:\/\/www\.sec\.gov\/Archives\/edgar\/data\/1563568\/000143774926023245\/ex_986209\.htm/);
});

test("server-renders the complete brand homepage with models and infrastructure", async () => {
  const response = await render("/");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Power Champion/i);
  assert.match(html, /Leading models\./);
  assert.match(html, /One key\./);
  assert.match(html, /Configuration, capacity, and delivery are scoped to your project\./i);
  assert.doesNotMatch(html, /codex-preview|Building your site|react-loading-skeleton/i);
});

test("server-renders every lab with a link to its current prices", async () => {
  const html = await (await render("/models")).text();
  assert.equal((html.match(/<article class="pg-row"/g) ?? []).length, 8);
  assert.equal(new Set(html.match(/href="https:\/\/www\.power-champion\.ai\/pricing\?vendor=[^"]+"/g)).size, 8);
});

test("server-renders pricing without prices or payment fields of its own", async () => {
  const html = await (await render("/pricing")).text();
  assert.equal(new Set(html.match(/href="https:\/\/www\.power-champion\.ai\/pricing\?vendor=[^"]+"/g)).size, 8);
  assert.doesNotMatch(html, /<input|prepaid|redeem codes|US\$\d/i);
});


test("server-renders each administration section and rejects unknown ones", async () => {
  for (const [path, heading] of [
    ["/admin", "Overview"],
    ["/admin/keys", "API keys"],
    ["/admin/redeem", "Redeem codes"],
    ["/admin/usage", "Usage"],
    ["/admin/gateway", "Gateway"],
    ["/admin/personas", "Personas"],
    ["/admin/allocation", "Node allocation"],
    ["/admin/engineers", "Engineers"],
    ["/admin/voice", "Phone agent"],
    ["/admin/security", "Change password"],
  ]) {
    const response = await render(path);
    assert.equal(response.status, 200, path);
    assert.match(await response.text(), new RegExp(`<h1 class="admin-content-title">${heading}</h1>`), path);
  }
  assert.equal((await render("/admin/not-a-section")).status, 404);
  assert.equal((await render("/admin/keys/extra")).status, 404);
  assert.equal((await render("/admin/redeem/x")).status, 404);
  assert.equal((await render("/admin/engineers/justin")).status, 404);
  assert.equal((await render("/admin/voice/x")).status, 404);
  assert.equal((await render("/admin/voice/stores")).status, 404);
  // Phase 2's Quality is an in-page tab of /admin/voice, not a route (phase2-contract §10.2).
  assert.equal((await render("/admin/voice/quality")).status, 404);
});

async function api(pathname, init = {}) {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(
    new Request(new URL(pathname, "http://localhost"), { ...init, headers: { host: "localhost", ...(init.headers ?? {}) } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("the built server answers the phone agent runtime route itself, and the browser boundary does not list it", async () => {
  // /api/voice-runtime/* (phase2-contract §3.1) is in the build: it refuses a call without a runtime token with its own
  // JSON (no portal is called), and paths or methods it does not know are its JSON 404, not the site's HTML 404 page.
  for (const [path, method] of [["/api/voice-runtime/config?number=0227001001", "GET"], ["/api/voice-runtime/calls", "POST"]]) {
    const response = await api(path, { method, ...(method === "POST" ? { body: "{}", headers: { "content-type": "application/json" } } : {}) });
    assert.equal(response.status, 401, path);
    assert.equal(response.headers.get("cache-control"), "no-store", path);
    assert.equal((await response.json()).error, "runtime_auth", path);
  }
  for (const [path, method] of [["/api/voice-runtime/usage", "GET"], ["/api/voice-runtime/calls", "GET"], ["/api/voice-runtime/config", "DELETE"]]) {
    const response = await api(path, { method });
    assert.equal(response.status, 404, `${method} ${path}`);
    assert.deepEqual(await response.json(), { error: "not_found", detail: "This runtime endpoint does not exist." }, `${method} ${path}`);
  }
  // The browser BFF never forwards to the portal's internal runtime routes.
  for (const path of ["/api/portal/voice/runtime/config?number=0227001001", "/api/portal/voice/runtime/calls"]) {
    const response = await api(path, { headers: { authorization: "Bearer test-only-runtime-token-0000000000" } });
    assert.equal(response.status, 404, path);
    assert.equal((await response.json()).error, "not_found", path);
  }
});

