// Learning guides shown in the "Learn" section and at /learn/.
//
// To add a written guide, drop a Markdown (.md) or MDX (.mdx) file into
// src/content/learn/ (copy rag.mdx and change its frontmatter). Use .mdx when
// you want figures from src/components/learn/. It gets its own page at
// /learn/<file-name>/ and a card on the home page automatically.
//
// Guides that are separate apps (like the Go course in public/go/) and
// multi-page courses (like the Rust course in src/content/rust/) are listed by
// hand in `appGuides` below.

import type { MarkdownInstance } from 'astro';

export type GuideFrontmatter = {
  title: string;
  subtitle?: string;
  subtitleBn?: string; // Bangla subtitle for bilingual guides
  summary: string; // one or two sentences for the card
  description?: string; // meta description for search engines
  lang?: 'en' | 'bn';
  /** Written in both English and Bangla with a language switch. */
  bilingual?: boolean;
  /** Language a first-time reader sees (bilingual guides). Default 'en'. */
  defaultLang?: 'en' | 'bn' | 'both';
  order?: number; // lower comes first
  tags?: string[];
  updated?: string; // YYYY-MM-DD
  draft?: boolean; // true hides the guide everywhere
};

export type Guide = GuideFrontmatter & {
  href: string;
  kind: 'Interactive course' | 'Written guide';
};

export const appGuides: Guide[] = [
  {
    title: 'Go, line by line',
    summary:
      'Animated, bilingual Go lessons: the running line is highlighted while memory, goroutines or an algorithm change beside it.',
    href: '/go/',
    kind: 'Interactive course',
    lang: 'bn',
    order: 1,
    tags: ['Go', 'DSA', 'English', 'বাংলা'],
  },
  {
    title: 'Rust, from the ground up',
    summary:
      'An interactive Rust course in English and Bangla, from "what is Rust?" to async and unsafe code: analogies, animated memory diagrams, exercises and quizzes in every lesson.',
    href: '/learn/rust/',
    kind: 'Interactive course',
    lang: 'en',
    order: 3,
    tags: ['Rust', 'Ownership', 'English', 'বাংলা'],
  },
];

export const slugOf = (path: string) => path.split('/').pop()!.replace(/\.mdx?$/, '');

// Every Markdown guide, loaded at build time. If both name.md and name.mdx
// exist, the .mdx one wins (so an old copy left behind does nothing).
const allGuideFiles = import.meta.glob<MarkdownInstance<GuideFrontmatter>>('../content/learn/*.{md,mdx}', {
  eager: true,
});
export const guideFiles = Object.fromEntries(
  Object.entries(allGuideFiles).filter(([path]) => !(path.endsWith('.md') && `${path}x` in allGuideFiles)),
);

export const markdownGuides: Guide[] = Object.entries(guideFiles)
  .filter(([, mod]) => !mod.frontmatter.draft)
  .map(([path, mod]) => ({ ...mod.frontmatter, href: `/learn/${slugOf(path)}/`, kind: 'Written guide' as const }));

export const guides: Guide[] = [...appGuides, ...markdownGuides].sort(
  (a, b) => (a.order ?? 99) - (b.order ?? 99) || a.title.localeCompare(b.title),
);
