# rashed9810.github.io

Personal research and portfolio site of **Md. Rashed Miah**, published at **https://rashed9810.github.io**.

Built with Astro 7, TypeScript and Tailwind CSS 4. Static output, no backend. Fonts are self-hosted and icons are inline SVG, so the page makes no third-party requests.

## Deploy (first time, about 5 minutes)

1. On GitHub, create a **new public repository named exactly `rashed9810.github.io`**. Leave it empty (no README, no .gitignore).
2. In a terminal, inside this folder:
   ```bash
   git remote add origin https://github.com/rashed9810/rashed9810.github.io.git
   git push -u origin main
   ```
3. In the repository on GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Open the **Actions** tab. The "Deploy to GitHub Pages" run takes 1–2 minutes. When it is green, the site is live at https://rashed9810.github.io.

After that, every push to `main` redeploys automatically.

## Run it locally

Requires Node.js 22 or newer.

```bash
npm install
npm run dev       # live-reloading dev server at http://localhost:4321
npm run check     # type check
npm run build     # production build into dist/
npm run preview   # serve the production build
```

## Updating content

All text lives in `src/data/`. You should not need to touch the components.

| To change… | Edit |
|---|---|
| Name, email, links, SEO description | `src/data/site.ts` |
| Research interests, papers, thesis | `src/data/research.ts` |
| Projects | `src/data/projects.ts` |
| Jobs | `src/data/experience.ts` |
| Skills | `src/data/skills.ts` |
| Degrees | `src/data/education.ts` |
| Learning guides (the "Learn" section) | `src/content/learn/*.md` and `src/data/learn.ts` |
| CV download | replace `public/cv/Md-Rashed-Miah-CV.pdf` (keep the file name) |
| Photo | replace `public/img/portrait-320.webp` and `portrait-640.webp` (square) |

### Adding a paper

Add an entry to `works` in `src/data/research.ts`:

```ts
{
  title: 'Your paper title',
  status: 'review',            // 'published' | 'review' | 'ongoing' | 'completed'
  kind: 'Journal article',
  year: '2027',
  authors: 'A. Author, Md. Rashed Miah, B. Author',  // your name is highlighted automatically
  venue: 'Journal or conference name',
  summary: 'Two-sentence summary.',
  links: [{ label: 'DOI', href: 'https://doi.org/...' }, { label: 'PDF', href: '...' }],
},
```

The page groups entries under **Published papers**, **Under review**, **Ongoing research** and **Completed research**, and hides empty groups. Use `published` only once a paper has a DOI or an official venue page.

### Adding a learning guide

The **Learn** section on the home page and the page at `/learn/` list every guide automatically.

**A written guide** (like `RAG, A to Z`):

1. Copy `src/content/learn/rag.mdx` to a new file, e.g. `src/content/learn/transformers.mdx`. The file name becomes the address: `/learn/transformers/`.
2. Change the frontmatter at the top:
   ```yaml
   ---
   title: 'Transformers, A to Z'
   subtitle: 'এক লাইনের বাংলা উপশিরোনাম'
   summary: 'One or two sentences shown on the card.'
   description: 'Sentence for search engines.'
   lang: bn            # bn for Bangla, en for English
   order: 3            # lower numbers appear first
   tags: ['Transformers', 'LLM', 'বাংলা']
   updated: '2026-12-20'
   draft: false        # true hides it while you are still writing
   ---
   ```
3. Write the guide below in Markdown. Every `## heading` appears in the contents list beside the text. Code blocks get syntax highlighting; tables and `<details><summary>question</summary>answer</details>` quiz boxes are styled.
4. `npm run dev`, check `http://localhost:4321/learn/transformers/`, then commit and push.

A plain `.md` file works too if the guide has no figures.

### Adding figures and animations to a guide

Guides written as `.mdx` can use the figure components in `src/components/learn/`. Import them at the top of the file (under the frontmatter), then use them anywhere in the text. Figures are numbered automatically.

```mdx
import Figure from '../../components/learn/Figure.astro';
import StepFlow from '../../components/learn/StepFlow.astro';

<Figure caption="What the figure shows" hint="How to use it (optional)">
  <StepFlow steps={[
    { title: 'Tokenize', sub: 'text → tokens', note: 'Shown in the note box when this step is active.' },
    { title: 'Attention', sub: 'tokens look at each other', note: '…', tone: 'ok' },
  ]} />
</Figure>
```

Reusable components (work for any topic, all data-driven):

| Component | What it draws | Props |
|---|---|---|
| `Figure` | Numbered frame with caption | `caption`, `hint?`, `wide?`, `label?` ("Figure" for English guides) |
| `StepFlow` | Animated step-by-step process; steps light up in turn, click any step | `steps` or `lanes` (`[{ label, steps }]`), `vertical?`, `interval?`, `autoplay?` |
| `Compare` | Two or three approaches side by side with an animated mini-flow | `sides: [{ title, tag?, tone: 'good' \| 'bad' \| 'neutral', flow?, points? }]` |
| `DecisionTree` | Interactive yes/no questions that end in a recommendation | `start`, `nodes: { id: { q, yes, no } \| { answer, detail?, tone? } }` |
| `NextToken` | How an LLM picks the next token | `rounds: [{ context, options: [{ t, p }] }]`, `finalNote?` |

Step tones: `signal` (default), `ok`, `warn`, `danger`, `muted`. Pass `lang="en"` to `StepFlow`, `DecisionTree` or `NextToken` for English button labels.

Topic-specific figures for the RAG guide live in `src/components/learn/rag/` (chunking playground, embedding map, vector playground, HNSW search, RRF fusion, encoder comparison, query journey, metric map). To build a new interactive figure, copy one of them: animated ones use `stepper()` from `src/components/learn/player.ts`, which gives Play / Pause / Next / Previous buttons (`<FigControls />`), keyboard arrows, play-once-when-visible, and no autoplay for visitors who turn on "reduce motion".

**An interactive app** (like `public/go/`): put its folder in `public/`, then add an entry to `appGuides` in `src/data/learn.ts`.

### Writing a guide in English and Bangla

A guide can offer a language switch (English / বাংলা / Both) at the top. Readers' choice is remembered; first-time visitors see `defaultLang`.

1. In the frontmatter add:
   ```yaml
   bilingual: true
   defaultLang: en          # en, bn or both
   subtitleBn: 'বাংলা subtitle'
   ```
2. Import the helpers at the top of the `.mdx` file:
   ```mdx
   import En from '../../components/learn/En.astro';
   import Bn from '../../components/learn/Bn.astro';
   import T from '../../components/learn/T.astro';
   ```
3. Write each passage twice. Leave a blank line after each opening tag so Markdown still works inside:
   ```mdx
   <En>

   An **embedding** turns text into a list of numbers.

   </En>
   <Bn>

   **Embedding** মানে লেখাকে সংখ্যার একটা list-এ বদলে ফেলা।

   </Bn>
   ```
   Headings, code blocks and figures go outside these blocks so they appear once. For a short inline phrase (such as a quiz question in `<summary>`) use `<T en="…" bn="…" />`.
4. Every figure prop that shows text accepts either a plain string or `{ en: '…', bn: '…' }`, for example `caption={{ en: 'The pipeline', bn: 'Pipeline-টা' }}`.

Style tip: keep technical terms (embedding, vector, chunk, prompt…) in English inside the Bangla text and explain them in plain words, rather than translating them.

### Adding Google Scholar or ORCID

Add them to `academicProfiles` in `src/data/site.ts`. They appear in the Contact section and in the structured data search engines read.

## Structure

```
src/
  content/learn/ written guides in Markdown (one file = one page)
  data/          content (edit these)
  components/    one file per section; VerifyDemo is the hero animation
  layouts/       Base.astro: <head>, SEO, Open Graph, JSON-LD
  pages/         index.astro, 404.astro, learn/ (guide list and guide pages)
  styles/        global.css: colour tokens, type, motion
public/          CV, photo, favicon, social image, robots.txt
.github/workflows/deploy.yml   build + deploy to GitHub Pages
```

## Accessibility and motion

Animations stop for visitors with "reduce motion" turned on in their operating system. The hero demo then shows its final state. Navigation works by keyboard, focus is always visible, and Escape closes the mobile menu.
