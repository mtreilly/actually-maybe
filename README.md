# Actually Maybe

Production releases can be made with `pnpm deploy:prod`. It builds and tests the
site, captures the current canonical pages, deploys to Vercel, and notifies
IndexNow about pages that changed, appeared, or disappeared. The public key file
is in `public/`. Git-triggered Vercel deployments do not run this local command,
so use it for publishing changes that should notify IndexNow.

A static personal blog built with Astro, TypeScript, and Markdown/MDX. The aim is
simple: write a thought, publish it, and make it readable by people and agents.
Read [AGENTS.md](AGENTS.md) for project standards and
[the architecture guide](.gravity/README.md) before changing shared boundaries.

## Write and publish

Put posts in `src/content/blog/`. The effective schema is `src/content.config.ts`.

```yaml
---
title: "A thought"
description: "A short summary."
pubDate: 2026-09-26
topics: ["learning"]
type: "note"
draft: true
---
```

Omit `draft` or set it to false to publish. Drafts remain in the authored collection
but are excluded from public HTML, Markdown, indexes, feeds, graph data, and sitemap.
Supported types are note, essay, guide, and link. Optional series metadata uses
`series: { name: "Learning Theory", part: 1, total: 3 }`.

The build computes reading time, topic connections, RSS, sitemap, and portable
representations automatically. No manual related-post metadata is required.

## Import into Substack

`/rss.xml` includes complete rendered articles. To import one article at a time,
use `https://actuallymaybe.com/feeds/post-slug.xml` in Substack's Settings →
Import / Export → Import posts. These feeds are generated automatically for
published posts, with absolute links and image URLs. Headings, lists, code,
and footnotes use ordinary HTML; the blog's navigation, scripts, and styling
are excluded. Footnote text is included, and footnote links open the original
blog article.

Substack imports are manual, not an ongoing subscription to the feed. Imported
posts appear on the Substack website. Sending one by email is a separate step
in its editor. Check the imported formatting before emailing subscribers.
Test one post before importing the complete archive from `/rss.xml`.

## Reading and portable access

Every content page has a Markdown sibling: `/index.md`, `/about.md`, `/contact.md`,
`/privacy.md`, `/blog/post-slug.md`, `/topics/topic.md`, `/type/guide.md`, `/graph.md`,
and the other page routes. Type collections appear once they contain a published post.
Search HTML and Markdown both include the complete published-post index; HTML
adds interactive title, description, and topic search when JavaScript is available.
Home HTML and Markdown select the same ten latest posts in the same order.

The article's Markdown menu copies text or a link and offers a native download.
Cmd/Ctrl+Shift+M copies the current article's Markdown. Cmd/Ctrl+K opens `/search/`.
There is no command palette or assistant launcher UI.

On Vercel, canonical content URLs also negotiate Markdown with
`Accept: text/markdown`. Root `middleware.ts` uses the generated route manifest;
local Astro preview serves explicit `.md` files but does not run that middleware.
Markdown responses use `text/markdown`. Error pages and non-page files are separate
outputs; do not append `.md` to RSS, JSON, or identity endpoints.

Agents can start with `/llms.txt`, `/about.llm`, `/.well-known/ai-profile`, or
`/data/graph.json`. Shared name, contact details, social profiles, and site origin
live in `src/data/identity.ts`; narrative biographies remain separate.
See [knowledge graph usage](docs/knowledge-graph-usage.md) for graph semantics.

## Develop and verify

Use the pinned Node major and package manager before working:

```bash
mise trust
mise install
mise exec -- pnpm install --frozen-lockfile
mise exec -- pnpm dev
```

| Command | Purpose |
| --- | --- |
| `pnpm build` | Produce static output and regenerate the tracked route manifest |
| `pnpm preview` | Preview static output locally |
| `pnpm test` | Compile middleware; test policies, content lifecycle, portable outputs, negotiation, and existing readiness checks |
| `pnpm typecheck:middleware` | Verify the independent middleware compilation boundary |
| `pnpm astro check` | Astro diagnostics, when the optional checking tool is installed |

Build tests run serially and use temporary content/identity probes with finally-block
restoration and baseline rebuilds. Do not run concurrent mutation tests in one checkout.
Commit `src/generated/route-manifest.json` after route or client-asset changes.
Biome is the formatter/linter; see the existing audit notes for verification limits.

The reading styles began with Astro's Bear Blog-based starter.

## Social artwork and favicon

The blue, hand-drawn approximation mark represents “Actually Maybe”. Editable
masters live in `src/assets/social-preview.svg` and `public/favicon.svg`. They
are static SVG artwork, compatible with a Rough.js-style visual language, with
no browser dependency. After editing either master, run:

```sh
node scripts/generate-brand-assets.mjs
```

Commit the generated PNG and ICO assets alongside the masters. `BaseHead.astro`
uses the 1200 × 630 PNG as the default social image; posts with a hero image use
that instead. Astro fingerprints the social image URL. When changing the favicon,
bump its SVG query version and rename its PNG links to refresh browser caches.
