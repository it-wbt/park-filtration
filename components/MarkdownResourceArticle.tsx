import Link from 'next/link';
import NextImage from 'next/image';
import { isValidElement, type ReactNode } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import Header from './Header';
import Footer from './Footer';
import StructuredData from './StructuredData';
import { breadcrumb, faqPageSchema, siteUrl, webPageSchema } from '../lib/seo';
import type { MarkdownResource } from '../lib/markdown-resources';
import { products } from '../lib/products';
import { productHref } from '../lib/product-routes';
import '../app/markdown-resource.css';

const cementBoilerSlug = 'cement-boiler-dust-collector-filter-bag-selection';
const cabinGuideSlug = 'automotive-cabin-air-filter-media-railway-hvac';
const cleanroomHepaGuideSlug = 'cleanroom-hepa-filter-grades-sizes-guide';
const cementBoilerSelectionMessage = "Final filter media grade and bag construction are confirmed against your plant's exact gas temperature, moisture, and dust profile.";

const cementBoilerMedia = [
  {
    name: 'Polyester (PET) Needle Felt',
    temperature: 'About 130–150°C, depending on grade and conditions',
    applications: 'Cement silos, raw mills and other standard dry-dust points',
    why: 'A widely used workhorse for dry, moderate-heat service. Check moisture and peak temperature before selection.',
  },
  {
    name: 'Nomex / Meta-Aramid Bag Filter',
    temperature: 'About 180–200°C, depending on grade and conditions',
    applications: 'Clinker coolers, kiln bypass and other high-heat exhaust points',
    why: 'Suited to hotter service within its confirmed operating limit. Check gas chemistry, moisture and temperature swings.',
  },
  {
    name: 'PPS (Ryton) Felt',
    temperature: 'Around 190°C, depending on grade and conditions',
    applications: 'Coal or biomass boiler flue gas with sulfur-bearing or acidic moisture',
    why: 'Considered where gas chemistry matters. Confirm oxygen, moisture, acid exposure and condensation conditions for the selected grade.',
  },
  {
    name: 'PTFE Membrane Laminated',
    temperature: 'Based on the base felt and its confirmed limit',
    applications: 'Fine or sticky dust and applications with defined emission-control requirements',
    why: 'A fine surface layer can help dust release during cleaning. The base fabric and complete bag still need to suit the process.',
  },
];

const cementPlantZones = [
  {
    name: 'Raw Mill & Silos',
    detail: 'Often standard dry-dust collection points. Name the collector and report any moisture, condensation risk, and normal or peak temperatures.',
  },
  {
    name: 'Coal Mill',
    detail: 'Use antistatic or conductive media when required by the plant dust assessment and collector specification. Include grounding and operating details so the assembly can be reviewed for static-related ignition risk.',
  },
  {
    name: 'Clinker Cooler',
    detail: 'Treat heat as a key selection point. Share normal and peak collector temperatures; high-temperature Nomex or another aramid grade may be needed, subject to confirming its limit against the actual gas conditions.',
  },
];

function nodeText(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(nodeText).join(' ');
  if (isValidElement<{ children?: ReactNode }>(node)) return nodeText(node.props.children);
  return '';
}

function containsFigure(node: ReactNode): boolean {
  if (Array.isArray(node)) return node.some(containsFigure);
  if (!isValidElement<{ children?: ReactNode }>(node)) return false;
  if (node.type === 'figure' || node.type === 'img') return true;
  if (typeof (node.props as { src?: unknown }).src === 'string') return true;
  return containsFigure(node.props.children);
}

function containsTechnicalImage(node: ReactNode): boolean {
  if (Array.isArray(node)) return node.some(containsTechnicalImage);
  if (!isValidElement<{ children?: ReactNode; src?: unknown }>(node)) return false;
  if (typeof node.props.src === 'string' && node.props.src.startsWith('/images/blog/')) return true;
  return containsTechnicalImage(node.props.children);
}

function CementBoilerQuickAnswer() {
  return <div className="resource-takeaways markdown-resource-summary cement-boiler-quick-answer">
    <h2>Three Quick Selection Rules</h2>
    <ul>
      <li><strong>Temperature Rule:</strong> Standard polyester is a common choice for dry dust up to about 130–150°C; high-heat kiln or clinker exhaust may need Nomex, up to about 180–200°C.</li>
      <li><strong>Moisture &amp; Acid Rule:</strong> Hot, acidic boiler gas can damage standard felt. Consider PPS or PTFE-laminated media only after checking the full gas chemistry and base fabric.</li>
      <li><strong>Fitment Rule:</strong> Match bag dimensions, top cuff or snap-band, and cage drawing. Do not reorder by old part name alone.</li>
    </ul>
  </div>;
}

function CementBoilerMediaTable() {
  return <div className="resource-table-scroll" role="region" aria-label="Industrial filter media comparison" tabIndex={0}>
    <table className="resource-table">
      <caption>Common industrial baghouse media and typical selection contexts</caption>
      <thead><tr><th scope="col">Media</th><th scope="col">Typical temperature</th><th scope="col">Best for</th><th scope="col">Why it may fit</th></tr></thead>
      <tbody>{cementBoilerMedia.map((media) => <tr key={media.name}>
        <th scope="row">{media.name}</th><td>{media.temperature}</td><td>{media.applications}</td><td>{media.why}</td>
      </tr>)}</tbody>
    </table>
  </div>;
}

function splitArticle(content: string) {
  const source = content.trimStart();
  const match = source.match(/^# ([^\n]+)\r?\n\s*((?:>[^\n]*(?:\r?\n|$))+)/);
  if (!match) throw new Error('Markdown resource needs an H1 followed by a summary blockquote');
  const body = source.slice(match[0].length).trim();
  const sections = [...body.matchAll(/^## (.+)$/gm)].map((entry, index) => ({ id: `step-${index + 1}`, title: entry[1].trim() }));
  return { heading: match[1], summary: match[2], body, sections };
}

export default function MarkdownResourceArticle({ post }: { post: MarkdownResource }) {
  const path = `/resources/${post.slug}`;
  const { heading, summary, body, sections } = splitArticle(post.content);
  const isCabinGuide = post.slug === cabinGuideSlug;
  const isCleanroomHepaGuide = post.slug === cleanroomHepaGuideSlug;
  const relatedSlugs = isCleanroomHepaGuide
    ? ['hepa-filter', 'pocket-filter']
    : isCabinGuide ? ['cabin-air-filter', 'panel-filter', 'filter-mats'] : ['bag-filter', 'cartridge-filter'];
  const relatedProducts = relatedSlugs.map((slug) => products.find((product) => product.slug === slug)).filter((product): product is (typeof products)[number] => Boolean(product));
  const cleanroomEnquiry = 'Share the required grade, housing drawing, airflow and test documentation for a review of the proposed HEPA filter assembly.';
  let headingIndex = 0;
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${siteUrl}${path}#article`,
    headline: heading,
    description: post.metaDescription,
    datePublished: post.publishedAt,
    ...(isCabinGuide ? { image: `${siteUrl}/images/blog/automotive-cabin-air-filter-media-layers.webp` } : {}),
    mainEntityOfPage: { '@id': `${siteUrl}${path}#webpage` },
    author: { '@type': 'Organization', '@id': `${siteUrl}/#organization` },
    publisher: { '@type': 'Organization', '@id': `${siteUrl}/#organization` },
  };

  return <>
    <Header />
    <main id="main-content" className="section resource-detail markdown-resource-page">
      <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/resources">Resources</Link><span>/</span><span>Buying guide</span></nav>
      <div className="resource-article-header markdown-resource-header">
        <div className="eyebrow">{post.category.toUpperCase()} / BUYER GUIDE</div>
        <h1>{heading}</h1>
        {post.slug !== cementBoilerSlug && <div className="resource-takeaways markdown-resource-summary">
          <ReactMarkdown remarkPlugins={[remarkGfm]} components={{
            blockquote({ children }) { return <>{children}</>; },
            a({ href, children }) { return href?.startsWith('/') ? <Link href={href}>{children}</Link> : <a href={href}>{children}</a>; },
          }}>{summary}</ReactMarkdown>
        </div>}
      </div>
      <div className="resource-article-layout" id="article-content">
        <article className="markdown-resource-article">
          <ReactMarkdown remarkPlugins={[remarkGfm]} skipHtml={isCleanroomHepaGuide} components={{
            blockquote({ children }) {
              if (post.slug === cementBoilerSlug) return <>{children}<CementBoilerQuickAnswer /></>;
              return <blockquote>{children}</blockquote>;
            },
            a({ href, children }) {
              if (href?.startsWith('/')) return <Link href={href}>{children}</Link>;
              if (href?.startsWith('mailto:')) return <a href={href}>{children}</a>;
              return <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
            },
            img({ src, alt, title }) {
              if (typeof src !== 'string' || !src.startsWith('/')) return null;
              if (isCleanroomHepaGuide && src === '/images/blog/cleanroom-hepa-airflow-and-seal.svg') {
                return <figure className="resource-illustration">
                  <NextImage src={src} alt={alt ?? ''} width={760} height={430} sizes="(max-width: 580px) 88vw, 520px" style={{ width: '100%', height: 'auto' }} unoptimized />
                  {title && <figcaption>{title}</figcaption>}
                </figure>;
              }
              const imageSrc = isCabinGuide ? `${src}?v=transparent-2` : src;
              const image = <NextImage src={imageSrc} alt={alt ?? ''} width={isCabinGuide ? 1378 : 1280} height={isCabinGuide ? 775 : 1280} sizes="(max-width: 760px) 100vw, 700px" unoptimized={isCabinGuide} />;
              if (isCabinGuide) return image;
              return <span className="markdown-product-figure" role="group" aria-label={alt ?? 'Resource illustration'}><Link href={post.targetProductUrl} aria-label="View PARK industrial bag filter product details">{image}</Link></span>;
            },
            h2({ children }) {
              const section = sections[headingIndex++];
              return <>
                <span className="resource-section-index">{String(headingIndex).padStart(2, '0')}</span><h2 id={section?.id}>{children}</h2>
              </>;
            },
            p({ children }) {
              if (containsFigure(children)) {
                return isCabinGuide
                  ? <figure className={`markdown-product-figure cabin-resource-image${containsTechnicalImage(children) ? ' cabin-resource-technical-figure' : ''}`}>{children}</figure>
                  : <>{children}</>;
              }
              const text = nodeText(children).toLowerCase();
              if (post.slug === cementBoilerSlug && (text.includes('final construction and media selection are confirmed') || text.includes('final filter media grade and bag construction are confirmed'))) {
                return <p>{cementBoilerSelectionMessage}</p>;
              }
              if (post.slug === cementBoilerSlug && text.includes('these are general starting points for industrial baghouse media')) {
                return <><p className="cement-boiler-media-note">{children}</p><CementBoilerMediaTable /></>;
              }
              if (post.slug === cementBoilerSlug && text.includes('a cement plant can have several dust collectors')) {
                return <><p>{children}</p><ul className="cement-boiler-zones" aria-label="Cement plant collection zones">{cementPlantZones.map((zone) => <li key={zone.name}><strong>{zone.name}:</strong> {zone.detail}</li>)}</ul></>;
              }
              return <p>{children}</p>;
            },
            table({ children }) {
              if (post.slug === cementBoilerSlug && nodeText(children).includes('Polyester (PET) Needle Felt')) return null;
              return <div className="resource-table-scroll" role="region" aria-label="Filter selection table" tabIndex={0}><table className="resource-table">{children}</table></div>;
            },
            ul({ children }) {
              if (post.slug === cementBoilerSlug && nodeText(children).toLowerCase().includes('raw mill and silos')) return null;
              return <ul>{children}</ul>;
            },
          }}>{body}</ReactMarkdown>
        </article>
        <aside className="resource-sidebar">
          <span className="eyebrow">IN THIS GUIDE</span>
          <nav aria-label="Guide contents">{sections.map((section, index) => <a key={section.id} href={`#${section.id}`}><span>{String(index + 1).padStart(2, '0')}</span>{section.title}</a>)}</nav>
          <div className="resource-sidebar-enquiry">
            <h3>Move from a question<br />to a specification.</h3>
            <p>{isCleanroomHepaGuide ? cleanroomEnquiry : isCabinGuide ? 'Share your vehicle or HVAC drawing, media requirement and airflow for a cabin or railway filter review.' : 'Share your collector drawing and operating conditions to discuss a suitable bag assembly.'}</p>
            <Link href="/contact">Discuss your specification <ArrowUpRight size={16} /></Link>
          </div>
        </aside>
      </div>
      <section className="resource-related markdown-resource-related" aria-labelledby="related-products-title">
        <div className="section-heading"><div><span className="eyebrow">PARK PRODUCT RANGE</span><h2 id="related-products-title">Explore the related products</h2></div><Link href="/products" className="underlined-link">Compare the range <ArrowRight size={16} /></Link></div>
        <div className="product-grid">{relatedProducts.map((product) => <Link key={product.slug} href={productHref(product.slug)} className="product-card">
          <div className="product-image"><NextImage sizes="(max-width: 640px) 90vw, (max-width: 1000px) 45vw, 640px" src={`/images/${product.image}.webp`} alt={product.name} width={480} height={360} loading="eager" /></div>
          <div className="product-info"><h3>{product.name}</h3><p>{product.description}</p><span className="markdown-product-link">View product details <ArrowUpRight size={16} /></span></div>
        </Link>)}</div>
        <p className="markdown-resource-related-note">{isCleanroomHepaGuide ? 'Confirm the grade, airflow and housing interface for each stage of the system.' : isCabinGuide ? 'Automotive cabin filters and railway panel filters serve different ventilation assemblies. Confirm the drawing and filter position before selecting a format.' : 'Bag filters and cartridge filters fit different collector designs. Check the existing element and mounting before selecting a replacement.'}</p>
      </section>
      <section className="section resource-hub-cta resource-article-cta markdown-resource-cta">
        <h2>{isCleanroomHepaGuide ? 'Ready to review your HEPA filter specification?' : isCabinGuide ? 'Ready to review your cabin filter specification?' : 'Ready to review your baghouse specification?'}</h2>
        <p>{isCleanroomHepaGuide ? cleanroomEnquiry : isCabinGuide ? 'Send the vehicle or HVAC drawing, target media function, airflow and quantity for a product-specific discussion.' : 'Send the collector drawing, process conditions and quantity for a product-specific discussion.'}</p>
        <Link href="/contact" className="button">{isCleanroomHepaGuide ? 'Discuss your HEPA filter specification' : isCabinGuide ? 'Discuss Your Cabin Filter Specification' : 'Discuss Your Baghouse Specification'} <ArrowUpRight size={17} /></Link>
      </section>
      <Link className="underlined-link" href="/resources">Explore more buying guides <ArrowRight size={17} /></Link>
    </main>
    <StructuredData data={breadcrumb([{ name: 'Home', path: '/' }, { name: 'Resources', path: '/resources' }, { name: post.title, path }])} />
    <StructuredData data={webPageSchema(post.title, post.metaDescription, path)} />
    <StructuredData data={articleSchema} />
    <StructuredData data={faqPageSchema(post.faqs)} />
    <Footer />
  </>;
}
