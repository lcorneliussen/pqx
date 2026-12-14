# Reading and building pqx

Start with [guide.md](guide.md) or [guide.de.md](guide.de.md). The first section gives the six moments of the affordance cycle. The last representation starts the next cycle. Keep their order and the headings in sync across languages.

Run `npm ci` once. Use `npm run preview` or the Dekit task `preview/server` to watch the guides, template and React example. The local static server uses `PQX_PORT` (default 8080) on loopback.

Run `npm run build` to generate `dist/`. The guide works without JavaScript. React and UI SDK run the interactive example in the browser. The demo simulates the server decision locally. It never submits an order. Try ten and eleven prints to see both paths.

## Export the affordance cycle

Install Chromium with `npx playwright install chromium --only-shell` and make sure FFmpeg with libx264 is on your path. Run `npm run export:cycle` for English or `npm run export:cycle -- de` for German. Find the looping GIF and silent MP4 in `exports/`.

The [exporter](tools/export-cycle.mjs) builds the guide and hovers each phrase on the page. Edit the words and their stage numbers once in `cycle.intro` in [content/guide.yaml](content/guide.yaml). The site and the animation use the same pairings. [The framing styles](tools/cycle.css) only apply during capture.

### Try the narrated version

The [HyperFrames exporter](tools/film/render.mjs) reads the English introduction from the built page. Kokoro turns that text into speech locally. Whisper times the highlights. The exporter checks the spoken words against the guide, then renders a narrated MP4 and a silent copy with the same timing.

Use the Chromium and FFmpeg setup above, Node 22.19 or later, and uv. Install the optional film tools once from the repository root.

```sh
npm ci --prefix tools/film
uv venv --python 3.12 exports/film/venv
uv pip install --python exports/film/venv/bin/python kokoro-onnx==0.6.1 soundfile==0.14.0
```

Run `npm run film`. The first run downloads speech models and can compile whisper.cpp with CMake and a C++ compiler. The generated HyperFrames project lives in `exports/film/cycle/`. Compare `exports/affordance-cycle-voice.mp4` and `exports/affordance-cycle-quick.mp4`. Both files play in a browser without the film tools.

## Edit the catalog

Edit [content/guide.yaml](content/guide.yaml). It holds the cycle, groups, principles, examples and reading links. Each entry has one place in the sequence and a pair of translations. Use Markdown for lists, emphasis and links inside the text. Keep existing anchors when you reword a title.

The first six groups use `step` to take their names from the corresponding stages of the cycle. Collaboration follows them as a separate group. Keep a principle with the decision it helps someone make. Move its whole entry, including the comparison and links, when you change its place. Keep previous addresses in `formerAnchors`, using a list for headings with more than one earlier address.

Foundations links back to principles that matter as a product grows. Add a translated `foundation` label to an existing principle to include it in that index. The guide and the site take the title and address from the principle.

The six controls above the order belong to the demo. When they reach the top of the window, the [reading bar](src/reading.js) pins the matching links. Scrolling and following these links leave the order alone. Check that the labels stay aligned and the bar leaves headings visible on narrow screens.

Use `try.scene` and `try.step` to open an order at a particular step. The scene names come from `scene` in `src/order.mjs`. An optional `hint` introduces the interaction.

The whole catalog stays visible. Link to a principle by its heading. If an address has to change, add the old anchor under the new one in `formerAnchors` so bookmarks still work.

Write the principle so that it still makes sense if someone replaces the illustration. Check which part of the opening sentence it helps a reader put into practice. A comparison should show why that decision matters.

Each principle has a `comparison`. Keep its `id` stable. Add the `title`, `before` and `after` text in both languages. The guidance comes first in reading order. Its example sits beside it on wide screens and below it on phones. The small Example link names the illustration for screen readers and links to the side currently on screen, such as `#before-edit` or `#after-edit`. The Markdown guides link to each principle and both sides of each example.

Use [src/comparisons.mjs](src/comparisons.mjs) to match the ID to two illustrations. Keep shared elements in the same place. With JavaScript off, the reader sees both illustrations and captions in order. With JavaScript on, the reader can drag the divider, press the arrow keys or use “Show the fix”. Scrolling reveals each fix as the reader moves past the illustration. Direct interaction keeps that slider where the reader leaves it. Reduced motion turns off the automatic reveal. Only “Try it” opens a scene in the live order.

For a moving comparison, pair the replay control in [src/comparisons.mjs](src/comparisons.mjs) with the gesture in [src/interactions.js](src/interactions.js). Each frame gives a delay in milliseconds, a pointer target and a cue. Both pictures run the same gesture. Keep the end result readable with motion off. A real tap, click or keystroke takes over.

Keep each illustrated order local to its comparison. [src/illustrated-order.js](src/illustrated-order.js) shares the quantity limits and approval rule with the main demo. In the bookmark example, open the old address inside the illustration. Leave the reader’s browser on the same principle.

Run `npm run build` after editing. It generates both web pages and both Markdown downloads. It also updates the copies of the downloads at the repository root so you can read them offline. The preview watches the canonical content and regenerates these files on save.

## Test the example

After `npm ci`, run `npx playwright install chromium --only-shell` once. Run `npm test` to check the order rules and the browser interactions. Playwright opens the freshly built pages in `dist/` directly.

Use `npm run test:unit` for the order rules or `npm run test:ui` for the browser checks. If a browser check fails, look in `test-results/` for the screenshot and trace. Keep those files local.

When a comparison depends on motion, test it as it plays. Advance the clock through each press and the server reply. Measure the position of the text while controls appear and disappear. Check the same interaction on a narrow screen. See [the gesture tests](test/ui/gestures.spec.mjs), [the save tests](test/ui/save-feedback.spec.mjs) and [the bookmark tests](test/ui/collaboration.spec.mjs).

## Publish a reviewed build

GitHub Pages serves the root of `gh-pages`. Run `npm test` first. Review both guides, the sample order and the generated files for private details.

Copy the contents of `dist/`, including `.nojekyll`, to a separate checkout of `gh-pages`. Preserve its `CNAME` file if the site uses a custom domain. Review the staged files, commit and push that branch. Keep preview files, test traces and local checkpoints out of the release.

Once GitHub finishes deploying, open both language pages and their Markdown links. Try changing the quantity, printing and cancelling the job.
