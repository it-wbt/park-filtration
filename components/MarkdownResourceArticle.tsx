import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import Header from './Header';
import Footer from './Footer';
import StructuredData from './StructuredData';
import { breadcrumb, faqPageSchema, siteUrl, webPageSchema } from '../lib/seo';
import type { MarkdownResource } from '../lib/markdown-resources';
import '../app/markdown-resource.css';

export default function MarkdownResourceArticle({ post }: { post: MarkdownResource }) {
  const path = `/resources/${post.slug}`;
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
    <main id="main-content" className="section markdown-resource-page">
      <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/resources">Resources</Link><span>/</span><span>{post.title}</span></nav>
      <div className="eyebrow">{post.category.toUpperCase()} / BUYER GUIDE</div>
      <article className="markdown-resource-article">
        <ReactMarkdown remarkPlugins={[remarkGfm]} components={{
          a({ href, children }) {
            return href?.startsWith('/') ? <Link href={href}>{children}</Link> : <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
          },
          table({ children }) { return <div className="markdown-table-scroll"><table>{children}</table></div>; },
        }}>{post.content}</ReactMarkdown>
      </article>
      <nav className="markdown-resource-next" aria-label="Next steps"><Link href={post.targetProductUrl}>Explore the PARK product range</Link><Link href="/contact">Discuss your specification</Link></nav>
    </main>
    <StructuredData data={breadcrumb([{ name: 'Home', path: '/' }, { name: 'Resources', path: '/resources' }, { name: post.title, path }])} />
    <StructuredData data={webPageSchema(post.title, post.metaDescription, path)} />
    <StructuredData data={articleSchema} />
    <StructuredData data={faqPageSchema(post.faqs)} />
    <Footer />
  </>;
}
