import NextImage from 'next/image';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowUpRight, Check, ArrowRight } from 'lucide-react';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import StructuredData from '../../../components/StructuredData';
import { buyerResources } from '../../../lib/buyer-resources';
import { products } from '../../../lib/products';
import { productHref } from '../../../lib/product-routes';
import { pageMetadata, breadcrumb, faqPageSchema, webPageSchema, siteUrl } from '../../../lib/seo';
import { getMarkdownResource, markdownResourceSlugs } from '../../../lib/markdown-resources';
import MarkdownResourceArticle from '../../../components/MarkdownResourceArticle';

const batteryGuideSlug = 'hybrid-ev-battery-cooling-air-filter-selection-guide';

export function generateStaticParams() {
  return [...buyerResources.map((resource) => ({ slug: resource.slug })), ...markdownResourceSlugs().map((slug) => ({ slug }))];
}

const resourceSeo: Record<string, { title: string; description: string }> = {
  [batteryGuideSlug]: {
    title: 'Hybrid & EV Battery Cooling Air Filters: OEM Selection Guide',
    description: 'Battery cooling air filter selection guide for hybrid & EV OEMs. Compare ISO 16890 nonwoven media grades, PET frame fitment, pressure drop and custom supply.',
  },
  'paint-booth-filter-guide': {
    title: 'Paint Booth Filter Media: Ceiling Filters & Mats | PARK',
    description: 'Explore PARK PET/PES paint booth filter media, ceiling filters and filter mats. Compare their listed roles, grades and roll or customer-specific cut options, then request a quote.',
  },
  'panel-pocket-hepa-air-filters': {
    title: 'AHU Filter Types & Name List: Panel, Pocket & HEPA | PARK',
    description: 'Plain-English AHU filter guide (G4–F9, ISO 16890, E10–U15). Compare panel, pocket & HEPA stages, pressure drop & sizing before you enquire.',
  },
  'bag-vs-cartridge-dust-collection': {
    title: 'Baghouse vs Cartridge Filters: Industrial Selection Guide',
    description: 'Compare baghouse bags and cartridge filters for dust type, airflow, temperature, cleaning, footprint and collector fit. For industrial B2B teams.',
  },
  'dust-collector-filter-bag-selection': {
    title: 'Dust Collector Filter Bag Selection | PARK Filtration',
    description: 'Review PARK industrial bag-filter materials, frame options and sizes. Prepare collector, dust and operating details for a product-specific quotation.',
  },
  'liquid-bag-filter-selection': {
    title: 'Liquid Bag Filter Selection: Micron Rating & Fit | PARK',
    description: 'Choose a process liquid bag filter by fluid, micron rating, flow, sealing ring and housing dimensions. Prepare the right details for a filtration enquiry.',
  },
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const markdownPost = getMarkdownResource(slug);
  if (markdownPost) return pageMetadata(markdownPost.title, markdownPost.metaDescription, `/resources/${slug}`, slug === 'automotive-cabin-air-filter-media-railway-hvac' ? '/images/blog/automotive-cabin-air-filter-media-layers.webp' : undefined);
  const resource = buyerResources.find((item) => item.slug === slug);
  const seo = resourceSeo[slug];

  return resource
    ? {
      ...pageMetadata(seo?.title ?? `${resource.title} | PARK`, seo?.description ?? resource.description, `/resources/${slug}`),
      ...(slug === 'dust-collector-filter-bag-selection' ? {
        title: 'Industrial Dust Collector Filter Bags: Selection & Specs',
        description: 'Choose industrial dust collector filter bags by listed PET, PP, PPS and PTFE media. Review size and frame options; request temperature limits and a product-specific quote.',
      } : {}),
    }
    : { title: 'Guide not found', robots: { index: false } };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const markdownPost = getMarkdownResource(slug);
  if (markdownPost) return <MarkdownResourceArticle post={markdownPost} />;
  const resource = buyerResources.find((item) => item.slug === slug);
  if (!resource) notFound();

  const related = products.filter((product) => resource.products.includes(product.slug));
  const relatedTargets: Record<string, { label: string; href: string }[]> = {
    'paint-booth-filter-guide': [{ label: 'Nonwoven filtration media', href: '/filtration-media' }],
    'panel-pocket-hepa-air-filters': [{ label: 'Nonwoven filtration media', href: '/filtration-media' }],
    'bag-vs-cartridge-dust-collection': [{ label: 'Nonwoven filtration media', href: '/filtration-media' }],
    'dust-collector-filter-bag-selection': [{ label: 'Nonwoven filtration media', href: '/filtration-media' }],
    'liquid-bag-filter-selection': [{ label: 'Nonwoven filtration media', href: '/filtration-media' }],
  };
  const faqs = resource.faqs ?? [{ question: resource.question, answer: resource.answer }];
  const faqSchema = faqPageSchema(faqs);
  const articleImage: Record<string, string> = {
    [batteryGuideSlug]: '/images/products/battery-air-filter.webp',
    'panel-pocket-hepa-air-filters': '/images/ahu-filter-stages-horizontal.webp',
    'bag-vs-cartridge-dust-collection': '/images/products/bag-filter.webp',
  };
  const articleSchema = articleImage[slug] ? {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${siteUrl}/resources/${slug}#article`,
    headline: resource.h1 ?? resource.title,
    description: resourceSeo[slug]?.description ?? resource.description,
    url: `${siteUrl}/resources/${slug}`,
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${siteUrl}/resources/${slug}#webpage` },
    image: `${siteUrl}${articleImage[slug]}`,
    author: { '@type': 'Organization', name: 'PARK Nonwoven Filtration', url: siteUrl },
    publisher: { '@type': 'Organization', '@id': `${siteUrl}/#organization`, name: 'PARK Nonwoven Filtration', url: siteUrl },
  } : null;

  return <>
    <Header />
    <main id="main-content" className="section resource-detail">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link><span>/</span><Link href="/resources">Resources</Link><span>/</span><span>Buying guide</span>
      </nav>
      <div className="resource-article-header">
        <div className="eyebrow">{resource.kicker} / {resource.readTime}</div>
        <h1>{resource.h1 ?? resource.title}</h1>
        {resource.directAnswer && <div className="resource-direct-answer"><h2>{resource.directAnswer.heading}</h2><p>{resource.directAnswer.text}</p></div>}
        {resource.topTable && <div className="resource-table-scroll resource-top-comparison" role="region" aria-label={resource.topTable.caption} tabIndex={0}><table className="resource-table"><caption>{resource.topTable.caption}</caption><thead><tr>{resource.topTable.headers.map((header)=><th scope="col" key={header}>{header}</th>)}</tr></thead><tbody>{resource.topTable.rows.map((row,rowIndex)=><tr key={rowIndex}>{row.map((cell,cellIndex)=>cellIndex===0?<th scope="row" key={cellIndex}>{cell}</th>:<td key={cellIndex}>{cell}</td>)}</tr>)}</tbody></table></div>}
        <p className="lead">{resource.intro}</p>
      </div>
      <div className="resource-article-layout">
        <article style={{ minWidth: 0 }}>
          {slug === 'panel-pocket-hepa-air-filters' && <section className="resource-article-section"><h2>AHU Filter Name List (Stage 1 to Stage 3)</h2><ul><li>Stage 1 — Pre-Filter / Panel Filter (G4) or Filter Mat (G2–G4): First intake filter that catches coarse dust and lint to protect coils and downstream stages.</li><li>Stage 2 — Secondary / Pocket (Bag) Filter (M5–F9 or ISO 16890): Extended-surface filter inside the AHU that captures finer airborne dust.</li><li>Stage 3 — Final / HEPA Filter (E10–U15, EN 1822 / ISO 29463): High-efficiency final-stage filter for controlled air in cleanrooms, laboratories, and medical equipment.</li></ul></section>}
          <div className={`resource-takeaways${resource.takeawaySteps ? ' resource-takeaways--steps' : ''}`}>
            {resource.takeawayHeading
              ? <h2 className="resource-takeaways-title">{resource.takeawayHeading}</h2>
              : <span className="eyebrow">WHAT TO KEEP IN MIND</span>}
            {resource.takeawayIntro && <p className="resource-takeaways-intro">{resource.takeawayIntro}</p>}
            {resource.takeawaySteps
              ? <ol className="resource-filter-steps">{resource.takeawaySteps.map((step, index) => <li key={step.name}>
                <span className="resource-filter-step-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <div className="resource-filter-step-content">
                  <h3>{step.name}</h3>
                  <span className="resource-filter-step-grades">{step.grades}</span>
                  <p className="resource-filter-step-question">{step.problem}</p>
                  <p>{step.description}</p>
                  <Link className="resource-filter-step-product" href={step.href}>
                    <span className="resource-filter-step-link-label">{step.linkLabel} <ArrowUpRight size={15} /></span>
                    <span className="resource-filter-step-preview" aria-hidden="true"><NextImage src={step.imageSrc} alt="" width={180} height={180} sizes="180px" loading="eager" /></span>
                  </Link>
                </div>
              </li>)}</ol>
              : resource.takeaways.map((text) => <p key={text}><Check size={17} />{text}</p>)}
            {resource.takeawayAction && <div className="resource-takeaways-action">
              <p>{resource.takeawayAction.text}</p>
              <Link href={resource.takeawayAction.href}>{resource.takeawayAction.label} <ArrowUpRight size={16} /></Link>
            </div>}
          </div>
          {resource.sections.map((section, index) => <section className="resource-article-section" id={`step-${index + 1}`} key={section.title}>
            <span className="resource-section-index">{String(index + 1).padStart(2, '0')}</span>
            <h2>{section.title}</h2>
            {section.paragraphs.map((text) => <p key={text}>{text}</p>)}
            {section.paragraphLinks?.map((link) => <p key={link.href}>
              {link.before}
              {link.external
                ? <a href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a>
                : <Link href={link.href}>{link.label}</Link>}
              {link.after}
            </p>)}
            {section.table && <div className={section.table.compact ? 'resource-table-scroll resource-table-scroll--compact' : 'resource-table-scroll'} role="region" aria-label={section.table.caption} tabIndex={0}>
              <table className="resource-table">
                <caption>{section.table.caption}</caption>
                <thead><tr>{section.table.headers.map((header) => <th scope="col" key={header}>{header}</th>)}</tr></thead>
                <tbody>{section.table.rows.map((row, rowIndex) => <tr key={`${section.title}-${rowIndex}`}>
                  {row.map((cell, cellIndex) => cellIndex === 0
                    ? <th scope="row" key={`${rowIndex}-${cellIndex}`}>{cell}</th>
                    : <td key={`${rowIndex}-${cellIndex}`}>{cell}</td>)}
                </tr>)}</tbody>
              </table>
            </div>}
            {section.checks && <ul className="resource-checklist">{section.checks.map((check) => <li key={check}><Check size={16} />{check}</li>)}</ul>}
            {section.numberedChecks && <ol className="resource-checklist">{section.numberedChecks.map((check, itemIndex) => <li key={check}><span aria-hidden="true">{itemIndex + 1}.</span>{check}</li>)}</ol>}
            {section.productLink && <Link className="underlined-link" href={section.productLink.href}>{section.productLink.label} <ArrowUpRight size={16} /></Link>}
            {section.illustration && <figure className={section.illustration.frameless ? 'resource-illustration' : 'resource-table-scroll'}>
              {section.illustration.mobileSrc
                ? <picture>
                  <source media="(max-width: 760px)" srcSet={section.illustration.mobileSrc} width={360} height={510} />
                  <img src={section.illustration.src} alt={section.illustration.alt} width={section.illustration.width} height={section.illustration.height} style={{ width: '100%', height: 'auto' }} />
                </picture>
                : <NextImage
                  src={section.illustration.src}
                  alt={section.illustration.alt}
                  width={section.illustration.width}
                  height={section.illustration.height}
                  sizes={section.illustration.frameless ? '(max-width: 580px) 88vw, 520px' : '(max-width: 760px) 90vw, 620px'}
                  style={{ maxWidth: '100%', height: 'auto', margin: '0 auto' }}
                />}
              {section.illustration.caption && (
                section.illustration.frameless
                  ? <figcaption>{section.illustration.caption}</figcaption>
                  : <figcaption className="resource-source-note" style={{ padding: '12px 18px', margin: 0, background: '#f6f9f8' }}>{section.illustration.caption}</figcaption>
              )}
            </figure>}
          </section>)}
          {slug === 'panel-pocket-hepa-air-filters' && <section className="resource-article-section"><h2>Panel HEPA Filter vs Pocket Filter: Which Stage Fits?</h2><p>A pocket filter (M5–F9 / ISO 16890) sits in the middle AHU stage to hold larger dust volumes before air reaches the final bank. A rigid panel-style HEPA filter (E10–U15, EN 1822 or ISO 29463) serves as the final controlled-air stage where very fine particle capture and a tight housing seal are required. Always confirm frame depth, seal type, and airflow from the AHU drawing before ordering.</p><p>See <Link href="/products/hepa-filters">industrial &amp; cleanroom HEPA filters</Link>, <Link href="/products/panel-filters">pleated AHU panel pre-filters</Link>, <Link href="/products/pocket-filters">HVAC pocket and pre-filter pockets</Link>, and <Link href="/products/filter-mats">nonwoven filter mats</Link>.</p></section>}
          <section className="resource-question">
            <h2>{resource.faqHeading ?? 'Frequently asked questions'}</h2>
            {faqs.map((faq, index) => <details key={faq.question} open={index === 0}>
              <summary>{resource.faqQuestionHeadings ? <h3 style={{ font: 'inherit', margin: 0 }}>{faq.question}</h3> : faq.question}</summary><p>{faq.answer}</p>
            </details>)}
          </section>
          {!resource.hideSourceNote && <div className="resource-source-note">Final media, fit, grade and operating conditions are confirmed for the selected filter and equipment.</div>}
        </article>
        <aside className="resource-sidebar">
          <span className="eyebrow">IN THIS GUIDE</span>
          <nav aria-label="Guide contents">{resource.sections.map((section, index) => <a key={section.title} href={`#step-${index + 1}`}><span>{String(index + 1).padStart(2, '0')}</span>{section.title}</a>)}</nav>
          <div className="resource-sidebar-enquiry">
            <h3>Move from a question<br />to a specification.</h3>
            <p>Share your system details and discuss the available product options.</p>
            <Link href="/#contact">Discuss your application <ArrowUpRight size={16} /></Link>
          </div>
        </aside>
      </div>
      <section className="resource-related">
        <div className="section-heading"><h2>Explore the relevant products</h2><Link href="/products" className="underlined-link">Compare the range <ArrowRight size={16} /></Link></div>
        <div className="product-grid">{related.map((product) => <Link key={product.slug} href={productHref(product.slug)} className="product-card">
          <div className="product-image"><NextImage sizes="(max-width: 640px) 90vw, (max-width: 1000px) 45vw, 640px" src={`/images/${product.image}.webp`} alt={product.name} width={480} height={360} loading="lazy" /></div>
          <div className="product-info"><h3>{product.name}</h3><p>{product.description}</p></div>
        </Link>)}</div>
        <nav className="resource-product-targets" aria-label="Related product and media pages">
          {(relatedTargets[slug] ?? []).map((target) => <Link key={target.href} href={target.href}>{target.label} <ArrowUpRight size={15} /></Link>)}
        </nav>
      </section>
      {resource.trustBlock && <section className="resource-manufacturing-trust" aria-labelledby="resource-manufacturing-trust-title">
        <h2 id="resource-manufacturing-trust-title">{resource.trustBlock.heading}</h2>
        <p>{resource.trustBlock.text}</p>
        <nav aria-label="PARK company and certification information">{resource.trustBlock.links.map((link) => <Link key={link.href} href={link.href}>{link.label} <ArrowUpRight size={16} /></Link>)}</nav>
      </section>}
      {resource.callToAction && <section className="section resource-hub-cta resource-article-cta">
        <h2>{resource.callToAction.title}</h2><p>{resource.callToAction.description}</p>
        <Link href={resource.callToAction.href} className="button">{resource.callToAction.label} <ArrowUpRight size={17} /></Link>
      </section>}
      <Link className="underlined-link" href="/resources">Explore more buying guides <ArrowRight size={17} /></Link>
    </main>
    <StructuredData data={breadcrumb([{ name: 'Home', path: '/' }, { name: 'Resources', path: '/resources' }, { name: resource.title, path: `/resources/${slug}` }])} />
    <StructuredData data={webPageSchema(resource.title, resource.description, `/resources/${slug}`)} />
    <StructuredData data={articleSchema} />
    <StructuredData data={faqSchema} />
    <Footer />
  </>;
}
