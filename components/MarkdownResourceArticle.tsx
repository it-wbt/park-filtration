import Link from 'next/link';
import NextImage from 'next/image';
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
  const relatedProducts = ['bag-filter', 'cartridge-filter'].map((slug) => products.find((product) => product.slug === slug)).filter((product): product is (typeof products)[number] => Boolean(product));
  let headingIndex = 0;
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${siteUrl}${path}#article`,
    headline: post.title,
    description: post.metaDescription,
    datePublished: post.publishedAt,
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
        <div className="resource-takeaways markdown-resource-summary">
          <ReactMarkdown remarkPlugins={[remarkGfm]} components={{
            blockquote({ children }) { return <>{children}</>; },
            a({ href, children }) { return href?.startsWith('/') ? <Link href={href}>{children}</Link> : <a href={href}>{children}</a>; },
          }}>{summary}</ReactMarkdown>
        </div>
      </div>
      <div className="resource-article-layout" id="article-content">
        <article className="markdown-resource-article">
          <ReactMarkdown remarkPlugins={[remarkGfm]} components={{
            a({ href, children }) {
              return href?.startsWith('/') ? <Link href={href}>{children}</Link> : <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
            },
            img({ src, alt, title }) {
              if (typeof src !== 'string' || !src.startsWith('/')) return null;
              return <figure className="markdown-product-figure">
                <Link href={post.targetProductUrl} aria-label="View PARK industrial bag filter product details">
                  <NextImage src={src} alt={alt ?? ''} width={1280} height={1280} sizes="(max-width: 760px) 100vw, 640px" />
                </Link>
                {title && <figcaption>{title}</figcaption>}
              </figure>;
            },
            h2({ children }) {
              const section = sections[headingIndex++];
              return <><span className="resource-section-index">{String(headingIndex).padStart(2, '0')}</span><h2 id={section?.id}>{children}</h2></>;
            },
            table({ children }) { return <div className="resource-table-scroll" role="region" aria-label="Filter bag selection table" tabIndex={0}><table className="resource-table">{children}</table></div>; },
          }}>{body}</ReactMarkdown>
        </article>
        <aside className="resource-sidebar">
          <span className="eyebrow">IN THIS GUIDE</span>
          <nav aria-label="Guide contents">{sections.map((section, index) => <a key={section.id} href={`#${section.id}`}><span>{String(index + 1).padStart(2, '0')}</span>{section.title}</a>)}</nav>
          <div className="resource-sidebar-enquiry">
            <h3>Move from a question<br />to a specification.</h3>
            <p>Share your collector drawing and operating conditions to discuss a suitable bag assembly.</p>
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
        <p className="markdown-resource-related-note">Bag filters and cartridge filters fit different collector designs. Check the existing element and mounting before selecting a replacement.</p>
      </section>
      <section className="section resource-hub-cta resource-article-cta markdown-resource-cta">
        <h2>Ready to review your baghouse specification?</h2>
        <p>Send the collector drawing, process conditions and quantity for a product-specific discussion.</p>
        <Link href="/contact" className="button">Discuss Your Baghouse Specification <ArrowUpRight size={17} /></Link>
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
