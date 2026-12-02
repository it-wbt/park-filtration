import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import matter from 'gray-matter';

export type MarkdownResource = {
  title: string;
  metaDescription: string;
  slug: string;
  publishedAt: string;
  category: string;
  targetProductUrl: string;
  faqs: { question: string; answer: string }[];
  content: string;
};

const resourceDirectory = join(process.cwd(), 'content', 'resources');

export function markdownResourceSlugs() {
  if (!existsSync(resourceDirectory)) return [];
  return readdirSync(resourceDirectory)
    .filter((name) => /^[a-z0-9-]+\.md$/.test(name))
    .map((name) => name.slice(0, -3));
}

export function getMarkdownResource(slug: string): MarkdownResource | null {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  const filename = join(resourceDirectory, `${slug}.md`);
  if (!existsSync(filename)) return null;

  const { data, content } = matter(readFileSync(filename, 'utf8'));
  if (data.slug !== slug || typeof data.title !== 'string' || typeof data.metaDescription !== 'string' || typeof data.publishedAt !== 'string' || typeof data.category !== 'string' || typeof data.targetProductUrl !== 'string' || !Array.isArray(data.faqs)) {
    throw new Error(`Invalid Markdown resource frontmatter: ${slug}`);
  }
  const faqs = data.faqs.map((faq: unknown) => {
    if (!faq || typeof faq !== 'object' || !('question' in faq) || !('answer' in faq) || typeof faq.question !== 'string' || typeof faq.answer !== 'string') {
      throw new Error(`Invalid Markdown resource FAQ: ${slug}`);
    }
    return { question: faq.question, answer: faq.answer };
  });
  if (!faqs.every((faq: { question: string }) => content.includes(`### ${faq.question}`))) {
    throw new Error(`Markdown resource FAQ is missing from visible content: ${slug}`);
  }
  return { title: data.title, metaDescription: data.metaDescription, slug, publishedAt: data.publishedAt, category: data.category, targetProductUrl: data.targetProductUrl, faqs, content };
}
