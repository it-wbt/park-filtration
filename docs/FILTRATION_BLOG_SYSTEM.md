# PARK Filtration B2B Blog System

This document records the master blog brief supplied by the site owner. Apply it alongside `AGENTS.md` and `BLOG-WRITING-GUIDE.local.md`. The repository's product-content rules take precedence for PARK product facts.

## Scope and workflow

- Write for industrial plants, OEM engineers and B2B procurement. Exclude retail home users, prices, discounts, “Buy Now” language and `Offer` schema.
- Before a new blog draft, complete the local guide's current-search Phase 1 SEO strategy and approval checkpoint. The owner has explicitly requested the cement-and-boiler article at `content/resources/cement-boiler-dust-collector-filter-bag-selection.md` twice after that topic and research were established; finish that named file against this brief.
- Use `reference/park-filtration-products.pptx` and `lib/catalogue-source.json` as the sole source of PARK product range, media, specifications, variants and listed applications. Competitor material can inform structure or general engineering explanation, but never PARK product claims. Cite reliable original sources for technical principles beyond the PARK catalogue.
- Do not infer an operating temperature, chemical compatibility, finish, membrane, certification, service life, savings figure or national supply claim from a material name. Request product-specific evidence when the supplied catalogue is silent.

## Article format and clarity

- Save each approved post as clean UTF-8 Markdown or MDX in `content/resources/`. Frontmatter must include `title`, `metaDescription`, `slug`, `publishedAt`, `category`, `targetProductUrl`, `primaryKeyword`, `secondaryKeywords` and `faqs`.
- Keep title under 60 characters and meta description under 155 characters. Put the primary keyword in both, the H1, the first 100 words and a relevant H2 without awkward repetition.
- Put an **“In 30 Seconds: What You Need to Know”** box immediately below the H1. State the practical problem, a 45–55 word direct answer and a decision rule. Follow it with a relatable plant or facility opening.
- Explain specialist terms in plain English before detail. Use short paragraphs, meaningful H2/H3 headings, a decision table where useful, and three practical selection mistakes. Distinguish general engineering guidance from catalogue-listed PARK options.
- Add at least three useful contextual links to the target product page, supporting internal guides and a B2B CTA to `/contact`. Use “Request Technical Datasheet / Sample”, “Submit RFQ / Sample Request” or “Discuss Your Baghouse Specification” language. A request for a sample is not a promise that a sample exists.
- Include three or four visible FAQs at the end. Keep frontmatter FAQ questions and answers aligned with the visible text so a future renderer can generate truthful `FAQPage` structured data. Use `Article` schema only when the post is actually rendered. Include no price fields.
- Describe actual visual assets in alt text and captions. Do not invent a diagram or imply a photograph shows a PARK facility unless verified.

## Six-panel, 50-role editorial check

Use these as internal review lenses. Do not claim that 50 independent people reviewed the post.

1. **12 B2B buyers:** cement maintenance, boiler/power operations, HVAC procurement, pharma quality, paint-shop supervision, EV battery engineering, nontechnical purchasing, plant ownership, chemical/process engineering, OEM design, Tier-1 automotive sourcing and commercial facility management. Check the relevant buyer's next specification step.
2. **10 technical SEO/AEO roles:** keyword intent, title/meta, direct-answer format, internal links, structured data, cannibalization, heading hierarchy, image descriptions, evidence/trust signals and URL/frontmatter.
3. **10 copy and conversion roles:** opening hook, jargon translation, RFQ placement, objections, comparison table, executive summary, brand voice, datasheet/sample request, zero-pricing scan and mobile readability.
4. **8 filtration researchers:** nonwoven process, polymer/fibre chemistry, airflow and pressure drop, standards, liquid micron basis, flame/safety ratings, lab evidence and failure analysis. Remove unsupported numerical or compatibility claims.
5. **6 commercial roles:** repeat-order needs, total operating cost, related products, export sourcing, supply reliability and in-house media positioning. Use a claim only if supported by PARK evidence.
6. **4 implementation roles:** Markdown/YAML parsing, Next.js rendering, clean HTML and link integrity, and final chief-editor review.

## Release checks

- Check frontmatter parsing, title/meta length, direct-answer word count, link targets, visible FAQ/frontmatter alignment and absence of retail or pricing language.
- Validate PARK content changes with `node scripts/audit-product-range.cjs` and `python scripts/audit-catalogue.py`.
- A Markdown source file is not automatically a live page: this repository currently renders buyer guides from `lib/buyer-resources.ts`. Implement and verify a renderer before claiming that a new Markdown post is published on the website.
