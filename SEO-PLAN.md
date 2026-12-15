# Help people find Lakshin Khurana on Google

**90-day plan · Baseline checked 16 December 2026**

Make [Lakshin Khurana’s portfolio](https://lakshin-khurana.vercel.app/) easy to find by full name, then grow visibility for **Lakshin** alone. A successful search should take someone straight to the portfolio or to a clearly identified profile that links to it.

## Where we stand

- Searching for “Lakshin Khurana” surfaced [Lakshin’s LinkedIn profile](https://www.linkedin.com/in/lakshin-khurana-b610402a1/). The first-name search mostly surfaced name meanings and surnames. These are sample results, not a universal Google ranking.
- A site-specific search returned no portfolio results. [Search Console URL Inspection](https://support.google.com/webmasters/answer/9012289?hl=en) can confirm this URL’s Google indexing status. A [site search](https://developers.google.com/search/docs/monitor-debug/search-operators/all-search-site) can omit indexed pages.
- The homepage returned HTTP 200 with a descriptive title, description, and no `noindex` directive. Its initial HTML contains an empty React root. Google can render JavaScript, but the biography, work, and links all depend on that step. The live page has no canonical link or structured data.
- The [GitHub profile](https://github.com/lakshinkhurana), [Kodeks](https://github.com/lakshinkhurana/kodeks), and [Music Transformer](https://github.com/lakshinkhurana/music-transformer) READMEs didn’t link to the portfolio when checked.

## Today · Establish a baseline and a path to the site

1. **Site owner** — Add `https://lakshin-khurana.vercel.app/` as a URL-prefix property in [Google Search Console](https://search.google.com/search-console/). Use Google’s [HTML verification tag or file](https://support.google.com/webmasters/answer/9008080?hl=en). Keep it in place through future deployments.
2. **Site owner** — Inspect the homepage. Record indexing status, last crawl, Google-selected canonical, and whether the live rendered page shows Lakshin’s name, MAIT, and both project titles. Request indexing once the live test passes. [Repeated requests don’t expedite crawling](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl).
3. **Profile owner** — Set the GitHub profile website field and LinkedIn Featured link to the same homepage. Add this line near the top of the GitHub profile README.

   > [Lakshin Khurana’s portfolio](https://lakshin-khurana.vercel.app/) · Try a code review with Kodeks or listen to my Music Transformer.

## Week 1 · Make the homepage readable immediately

- **Keep the existing design.** In `src/main.jsx`, separate the portfolio component from browser startup. Render the same React content into `index.html` at build time and hydrate it in the browser. Keep the clock, animated text, audio, and zoom interactive. [Google’s JavaScript guidance](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics) explains why prerendering helps.
- In `index.html`, keep the existing full-name title and add a [canonical link](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) to the production homepage. Keep the name prominent in the visible H1. Use “I’m Lakshin” naturally in the introduction.
- Add [ProfilePage markup](https://developers.google.com/search/docs/appearance/structured-data/profile-page) with a Person named Lakshin Khurana, the handle `lakshinkhurana`, and verified GitHub and LinkedIn URLs in `sameAs`. Use [WebSite markup](https://developers.google.com/search/docs/appearance/site-names) to suggest “Lakshin Khurana” as the site name. Keep claims consistent with visible text.
- **Verify** — With JavaScript disabled, read the name, bio, both projects, and contact links. With it enabled, test desktop mode, MIDI playback, and the offline export. Validate markup with [Rich Results Test](https://search.google.com/test/rich-results) and inspect the production URL again.

## Weeks 2–4 · Publish work people can cite

Give each project a permanent page, linked from both the normal portfolio and the retro desktop. Each page should have a distinct title, a visible author link back to the homepage, a self-canonical, and a link to the source. Keep the interactive examples on the homepage.

| Proposed URL | Page title | What to demonstrate |
| --- | --- | --- |
| `/projects/music-transformer/` | Why Predicting Padding Made My Music Model Look Accurate — Lakshin Khurana | Explain the difference between padding and musical notes, show the masking fix and held-out perplexity of 6.26, and play the actual MIDI excerpt. |
| `/projects/kodeks/` | How Kodeks Reviews Code Across Files — Lakshin Khurana | Trace the price-formatting example from the diff to the caller and explain how the review checks line numbers. Clearly label it as an illustrative example. |

Link each write-up from its matching GitHub README. Share the specific experiment or lesson when discussing the project with peers. Prioritize accurate credits on real project, hackathon, and college pages. Avoid paid links, repeated keywords, and duplicate pages targeting variations of the name.

Both `/robots.txt` and `/sitemap.xml` returned 404 during the baseline check. Neither is a prerequisite for this one-page site. When the project pages go live, list the three canonical URLs in `public/sitemap.xml`, reference it in `public/robots.txt`, and [submit the sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview). Verify direct visits to each page return its own content and HTTP 200.

## Days 30, 60, and 90 · Measure and adjust

Use the [Google Search Console Performance report](https://support.google.com/webmasters/answer/7576553?hl=en). Compare the latest 28 days with the prior 28 days when available. Track India separately from worldwide results. Vercel Analytics measures visits after the click.

| Query filter | Milestone | Decision |
| --- | --- | --- |
| Exact `lakshin khurana` | First clicks, then sustained top-three average position | If visibility is weak, check indexing, canonical choice, and links from existing profiles first. |
| Exact `lakshin` | First reported impressions, then clicks across consecutive periods | If impressions grow, check which page appears. If they stay sparse, build more genuine references to the work under the full name. |
| Named queries such as `lakshin mait`, `lakshin kodeks` and `lakshin github` | Searchers reach the matching page | Improve that page’s introduction and internal links using the questions people actually search for. |

Record impressions, clicks, click-through rate, average position, and landing page for each group. A missing low-volume query is inconclusive. If the homepage is still unindexed, investigate URL Inspection’s specific reason before publishing more pages. These are goals, not forecasts. [Google’s SEO guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) explains why rankings vary and changes take time.
