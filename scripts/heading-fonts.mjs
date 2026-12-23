// Rebuilds public/fonts/heading-*.woff2: Noto Sans Black (SIL Open Font License 1.1) cut down
// to the characters used in the localized h1 and h2 headings, so visitors never call a font
// service. Run it against a local server whenever a localized heading changes:
//   node scripts/heading-fonts.mjs http://localhost:3000
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";

const base = process.argv[2] ?? "http://localhost:3000";
const FAMILIES = { "zh-Hant": "Noto+Sans+TC", ja: "Noto+Sans+JP", ko: "Noto+Sans+KR" };
const SECTIONS = ["", "/models", "/pricing", "/infrastructure", "/company", "/agent-platform"];
// A browser user agent is needed to be offered woff2.
const headers = { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36" };

async function read(url) {
  const response = await fetch(url, { headers });
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  return response;
}

await mkdir(new URL("../public/fonts/", import.meta.url), { recursive: true });
const glyphs = {};
const stylesheet = new URL("../app/refresh.css", import.meta.url);
let styles = await readFile(stylesheet, "utf8");
for (const [language, family] of Object.entries(FAMILIES)) {
  let text = "";
  for (const section of SECTIONS) {
    const html = await (await read(`${base}/${language}${section}`)).text();
    for (const [, heading] of html.matchAll(/<h[12][^>]*>([\s\S]*?)<\/h[12]>/g)) text += heading.replace(/<[^>]+>/g, "");
  }
  // Latin letters come from the site's own font.
  glyphs[language] = [...new Set(text)].filter((glyph) => glyph.charCodeAt(0) > 0x2e7f).sort().join("");
  const css = await (await read(`https://fonts.googleapis.com/css2?family=${family}:wght@900&text=${encodeURIComponent(glyphs[language])}`)).text();
  const sources = [...css.matchAll(/url\((https:[^)]+)\) format\('woff2'\)/g)];
  if (sources.length !== 1) throw new Error(`Expected one font file for ${language}, got ${sources.length}`);
  const font = Buffer.from(await (await read(sources[0][1])).arrayBuffer());
  await writeFile(new URL(`../public/fonts/heading-${language}.woff2`, import.meta.url), font);
  // The CDN keeps fonts for hours, so a changed file needs a changed address.
  const version = createHash("sha256").update(font).digest("hex").slice(0, 8);
  styles = styles.replace(new RegExp(`/fonts/heading-${language}\\.woff2[^"]*`), `/fonts/heading-${language}.woff2?v=${version}`);
  console.log(language, [...glyphs[language]].length, "glyphs", font.length, "bytes");
}
await writeFile(stylesheet, styles);
await writeFile(new URL("../lib/heading-glyphs.json", import.meta.url), `${JSON.stringify(glyphs, null, 2)}\n`);
