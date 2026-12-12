// Gera studio/seed/seed.json com o conteúdo local do site (src/content/fallback.js),
// para importar no Sanity de uma vez: (na pasta studio) npm run seed
// Imagens não vão no seed: envie pelo Studio depois.
import { randomUUID } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { fallbackContent as c } from "../../src/content/fallback.js";

const here = dirname(fileURLToPath(import.meta.url));
const key = () => randomUUID().slice(0, 12);
const items = (arr, _type, map = (x) => x) => arr.map((x) => ({ _key: key(), _type, ...map(x) }));
const strings = (arr) => arr.slice();

const docs = [
  {
    _id: "siteSettings",
    _type: "siteSettings",
    whatsapp: c.settings.whatsapp,
    phoneDisplay: c.settings.phoneDisplay,
    address: c.settings.address,
    ...(c.settings.hours ? { hours: c.settings.hours } : {}),
    ...(c.settings.instagram ? { instagram: c.settings.instagram } : {}),
    stats: items(c.settings.stats, "stat"),
    processSteps: items(c.settings.processSteps, "processStep", ({ title, description }) => ({ title, description })),
  },
  {
    _id: "aboutPage",
    _type: "aboutPage",
    summary: c.about.summary,
    checks: strings(c.about.checks),
    lead: c.about.lead,
    timeline: items(c.about.timeline, "timelineItem"),
    values: items(c.about.values, "valueItem"),
  },
  ...c.services.map((s, i) => ({
    _type: "service",
    name: s.name,
    slug: { _type: "slug", current: s.slug },
    number: s.number,
    order: i + 1,
    shortDescription: s.shortDescription,
    ...(s.resultCaption ? { resultCaption: s.resultCaption } : {}),
    ...(s.resultReversed ? { resultReversed: true } : {}),
    ...(s.compareZoom ? { compareZoom: s.compareZoom, compareFocus: s.compareFocus } : {}),
    lead: s.lead,
    types: items(s.types, "titledText"),
    benefits: strings(s.benefits),
    faq: items(s.faq, "faqItem"),
  })),
  ...c.testimonials.map((t, i) => ({ _type: "testimonial", name: t.name, source: t.source, quote: t.quote, ...(t.compareZoom ? { compareZoom: t.compareZoom, compareFocus: t.compareFocus } : {}), order: i + 1 })),
  ...c.tips.map((t, i) => ({ _type: "tip", text: t.text, order: i + 1 })),
];

const out = join(here, "..", "seed", "seed.json");
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, JSON.stringify(docs, null, 2));
console.log(`seed: ${docs.length} documentos -> ${out}`);
