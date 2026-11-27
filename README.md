# KwikPOS Live User Manual

A searchable web version of the **KwikPOS Live User Manual** (OneClickTech, 2026), with screenshots taken from the live dashboard at <https://insights.kwikpos.ph/kwikpos-live-sales/>.

Built with Angular 19. Every page is prerendered to static HTML at build time.

## Develop

```bash
npm install
npm start            # http://localhost:4200
npm run build        # output in dist/kwikpos-live-manual/browser (static files)
```

## Editing content

All manual text lives in [`src/app/manual/content.ts`](src/app/manual/content.ts), organized as chapters → topics. Each topic has:

- `title`, `summary`, `appPath` (where the screen is in KwikPOS Live)
- `shot`: a screenshot file name in `public/screenshots/` (without `.jpg`)
- `body`: a small Markdown subset: paragraphs, `### ` headings, `- ` / `1. ` lists (indent to nest), `> ` notes, `**bold**` and `` `code` ``

Adding a topic to `content.ts` adds it to the sidebar, search, chapter page, previous/next links and the prerendered routes automatically.

## Refreshing screenshots

Screenshots are captured with Playwright using your installed Google Chrome.

1. Sign in (opens a Chrome window; log in yourself, the session is saved to `.auth/`, which is git-ignored):

   ```bash
   node tools/login.mjs
   ```

2. Capture every page from the KwikPOS Live menu into `public/screenshots/`:

   ```bash
   node tools/capture.mjs            # all pages
   node tools/capture.mjs inventory  # only routes containing "inventory"
   ```

3. Capture the numbered step-by-step guide images into `public/guides/`:

   ```bash
   node tools/guides.mjs                    # all guides
   node tools/guides.mjs create-department  # guides whose id contains this text
   ```

   Guides are defined in [`src/app/manual/guides.ts`](src/app/manual/guides.ts). Each marker targets a button, a form field (by its label), text, or a CSS selector; the script draws a highlight and a numbered circle on it, and the site shows the same numbers next to each step. If a target can't be found, the script prints `WARN` and writes the visible controls to `.auth/missing-*.txt`.

   The guide script only clicks buttons that open a form (`Add…`, `New…`, `Create…`, `Notify When Offline`) and a few read-only view switches (drill-down links, form tabs, the settings and notification panels). It never types, saves, deletes, pings, syncs, backs up or zaps.

The screenshot capture script only navigates; it never clicks buttons. It blurs any email addresses on the page before taking each screenshot. Review the images for other sensitive data (sales figures, staff names) before publishing.
