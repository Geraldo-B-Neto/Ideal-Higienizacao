// Uma única query busca todo o conteúdo do site (é pouco conteúdo: 1 requisição, via CDN).
// As projeções devolvem exatamente o formato de src/content/fallback.js.
const img = (field) => `"${field}": ${field}.asset->url`;

export const siteContentQuery = /* groq */ `{
  "settings": *[_id == "siteSettings"][0]{
    whatsapp, phoneDisplay, address, hours, instagram,
    ${img("heroImage")}, ${img("ctaImage")}, ${img("aboutImage")},
    stats[]{ value, prefix, decimals, label },
    processSteps[]{ title, description, ${img("image")} }
  },
  "services": *[_type == "service" && defined(slug.current)] | order(order asc, number asc){
    "slug": slug.current, number, name, shortDescription, lead,
    ${img("image")}, ${img("beforeImage")}, ${img("afterImage")},
    ${img("resultImage")}, resultCaption, resultReversed, compareZoom, compareFocus,
    types[]{ title, description },
    benefits,
    faq[]{ question, answer }
  },
  "testimonials": *[_type == "testimonial"] | order(order asc, _createdAt asc){
    name, source, quote, ${img("avatar")}, ${img("before")}, ${img("after")}, compareZoom, compareFocus
  },
  "tips": *[_type == "tip"] | order(order asc, _createdAt asc){
    text, ${img("image")}
  },
  "about": *[_id == "aboutPage"][0]{
    summary, checks, lead,
    timeline[]{ year, title, text },
    values[]{ title, text },
    gallery[]{ ${img("image")}, caption }
  }
}`;
