# Dev tools

Checks for the content and the app. **Nothing in this folder ships** — the site
itself stays dependency-free with no build step.

## One-time setup

`verify.js` and `serve.js` need only Node. The three browser tools drive a real
Chrome (or Edge) that is already installed on the machine:

```
cd tools
npm install          # installs puppeteer-core only (no bundled browser download)
```

If the browser isn't found automatically, point at it:
`set DILIGENT_CHROME=C:\path\to\chrome.exe`

## Running the checks

Start a server in one terminal and leave it running:

```
node tools/serve.js                  # http://127.0.0.1:8000
```

Then, from the project root:

| Command | What it checks | Needs browser |
|---|---|---|
| `node tools/verify.js` | **The maths.** Every generator ×3000: no throws, valid MCQ indices, balanced `$`, each numeric solution's last number equals the answer key, and ≥5 distinct variants per question. | no |
| `node tools/render-lint.js [n]` | **What the student sees.** Renders every note, example and question variant through real KaTeX and flags invalid TeX, unrendered `$`, and LaTeX leaking into prose. | yes |
| `node tools/diagram-lint.js [n]` | **The figures.** Measures every SVG label's bounding box across many variants; flags labels clipped by the viewBox or overlapping each other. | yes |
| `node tools/browser-test.js` | **The app.** Every topic page builds, tabs and tiers load, examples reveal, 🔁 New numbers regenerates, grading marks right/wrong correctly, Mixed Revision generates, PWA installs. Screenshots → `tools/shots/`. | yes |

Run all four before shipping a content change. `verify.js` and `render-lint.js`
are complementary — the first checks the answer is *right*, the second checks it
is *readable*.

## Why the lints load `revise.html`

`render-lint.js` and `diagram-lint.js` sweep every topic in
`window.DILIGENT_CONTENT`, so they are only as thorough as the page they run on.
Since `topic.html` loads just the topic in `?id=`, linting from there would
quietly check one topic and still print a green tick. Both now load
`revise.html`, which pulls in the whole bank, and both refuse to run unless the
number of loaded topics matches the number the registry marks live.

## Why the render lint exists

`verify.js` counts `$` delimiters and treats `\$` as escaped, so it passes
`cost \$34` — which KaTeX renders to the student as a literal `\$34`. The same
bug in the form `\$X$` renders as `\` followed by a maths *X*. Only a real
renderer catches these, which is what `render-lint.js` does.

## Why the offline check blocks DNS, not the page

The offline section launches its own Chrome with every external host mapped to
`~NOTFOUND`. The obvious approach — `page.setOfflineMode(true)` — is useless
here: it applies to the page's target and not to the service worker's, so the
worker keeps its own network. A CDN script then gets fetched by the worker and
handed back as a 200 marked `fromServiceWorker`, and the check passes no matter
what the pages reference. That false pass was observed before the resolver
approach replaced it. Blocking resolution covers every target at once.

## Note on the service worker

`sw.js` is cache-first, so **bump `CACHE` in `sw.js` on every content change**
or installed users keep the old files forever. The browser tools unregister the
service worker before testing so they never read a stale cache.
