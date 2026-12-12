# Reading and building pqx

Start with [guide.md](guide.md) or [guide.de.md](guide.de.md). The first section gives the six moments of the affordance cycle. The last representation starts the next cycle. Keep their order and the headings in sync across languages.

Run `npm ci` once. Use `npm run preview` or the Dekit task `preview/server` to watch the guides, template and React example. The local static server uses `PQX_PORT` (default 8080) on loopback.

Run `npm run build` to generate `dist/`. The guide works without JavaScript. React and UI SDK run the interactive example in the browser. The demo simulates the server decision locally. It never submits an order. Try ten and eleven prints to see both paths.

After editorial and privacy review, serve the contents of `dist/` at any path, including a GitHub Pages project path.
