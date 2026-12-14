# VaporDeck UI

[Open the gallery](https://brajesh31-dev.github.io/vapordeck-ui/) · [Brajesh Kumar](https://github.com/brajesh31-dev) · [Source](https://github.com/brajesh31-dev/vapordeck-ui)

![VaporDeck UI gallery with a CD dial, equalizer and pool slider](gallery/title.jpg)

Seven standalone web components share a clock, sound engine and event bus. Each script includes its artwork and fonts. The CD dial can also play the five tracks in [audio](audio/).

## Try a control

Copy [toggle.js](toggle/toggle.js) beside your HTML file and add this markup.

```html
<script src="./toggle.js"></script>
<vapordeck-toggle checked></vapordeck-toggle>
```

Read the component guides for the [CD dial](cd-dial/README.md), [equalizer](eq/README.md), [pool slider](slider/README.md), [toggle](toggle/README.md), [cascade button](button/README.md), [CRT tabs](tabs/README.md) and [agent status](agent-status/README.md).

## Develop locally

Use Node.js 24.2 or later. Run `python -m http.server 8000` in the repository root and open [the local gallery](http://localhost:8000/gallery/). Set `CHROME` to your Chrome executable if Chromium is unavailable on PATH.

Edit `core.js`, `src/` and `tools/spec.mjs` for component changes. With the server running, use a second terminal to rebuild and test.

```sh
node tools/build.mjs
node tools/docs.mjs
node tools/test.mjs
node tools/shot.mjs
```

The last command refreshes the gallery preview. See the [skill](skills/vapordeck-ui/SKILL.md) for a starter component and the [design notes](making-of/README.md) for the artwork process.

## GitHub Pages

Select **GitHub Actions** under **Settings → Pages → Build and deployment**. The [Pages workflow](.github/workflows/pages.yml) checks generated files and publishes on pushes to `main` or manual dispatch. Commit the generated files with the source changes.
