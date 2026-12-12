# Reading and building pqx

Start with [guide.md](guide.md) or [guide.de.md](guide.de.md). The first section gives the six moments of the affordance cycle. The last representation starts the next cycle. Keep their order and the headings in sync across languages.

Run `npm ci` once. Use `npm run preview` or the Dekit task `preview/server` to watch the guides, template and React example. The local static server uses `PQX_PORT` (default 8080) on loopback.

Run `npm run build` to generate `dist/`. The guide works without JavaScript. React and UI SDK run the interactive example in the browser. The demo simulates the server decision locally. It never submits an order. Try ten and eleven prints to see both paths.

## Edit the catalog

The two Markdown files supply the headings, tips, examples and reading links. Each section between the cycle and the field notes becomes one group. Each third-level heading becomes a principle with a direct link. Keep existing links working if you rename one.

Use `<!-- try quantity 2 -->` at the end of a tip to open the order at a particular step. The scene names come from `scene` in `src/order.mjs`.

For a walkthrough, put a marker like `<!-- example align -->` before a blockquote with a title and two paragraphs, one for each version. The page reads those examples in catalog order. Use the same keys in both languages and supply the matching demonstration in `src/examples.mjs`. Show the mistake only in the first version. Keep both versions on the same simulated server.

## Test the example

After `npm ci`, run `npx playwright install chromium --only-shell` once. Run `npm test` to check the order rules and the browser interactions. Playwright opens the freshly built pages in `dist/` directly.

Use `npm run test:unit` for the order rules or `npm run test:ui` for the browser checks. If a browser check fails, look in `test-results/` for the screenshot and trace. Keep those files local.

## Publish a reviewed build

GitHub Pages serves the root of `gh-pages`. Run `npm test` first. Review both guides, the sample order and the generated files for private details.

Copy the contents of `dist/`, including `.nojekyll`, to a separate checkout of `gh-pages`. Preserve its `CNAME` file if the site uses a custom domain. Review the staged files, commit and push that branch. Keep preview files, test traces and local checkpoints out of the release.

Once GitHub finishes deploying, open both language pages and their Markdown links. Try changing the quantity, printing and cancelling the job.
