# Reading and building pqx

Start with [guide.md](guide.md) or [guide.de.md](guide.de.md). The first section gives the six moments of the affordance cycle. The last representation starts the next cycle. Keep their order and the headings in sync across languages.

Run `npm ci` once. Use `npm run preview` or the Dekit task `preview/server` to watch the guides, template and React example. The local static server uses `PQX_PORT` (default 8080) on loopback.

Run `npm run build` to generate `dist/`. The guide works without JavaScript. React and UI SDK run the interactive example in the browser. The demo simulates the server decision locally. It never submits an order. Try ten and eleven prints to see both paths.

## Test the example

After `npm ci`, run `npx playwright install chromium --only-shell` once. Run `npm test` to check the order rules and the browser interactions. Playwright opens the freshly built pages in `dist/` directly.

Use `npm run test:unit` for the order rules or `npm run test:ui` for the browser checks. If a browser check fails, look in `test-results/` for the screenshot and trace. Keep those files local.

After editorial and privacy review, serve the contents of `dist/` at any path, including a GitHub Pages project path.
