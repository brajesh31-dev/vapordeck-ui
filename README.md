<div align="center">
  <picture>
    <source media="(prefers-color-scheme: light)" srcset="./docs/assets/vapordeck-light.svg">
    <img src="./docs/assets/vapordeck-dark.svg" width="100%" alt="VaporDeck UI: seven vaporwave browser controls by Brajesh Kumar">
  </picture>

[![Live demo](https://img.shields.io/badge/Live%20demo-A35280?style=flat-square)](https://brajesh31-dev.github.io/vapordeck-ui/gallery/) [![Release v1.0.0](https://img.shields.io/badge/Release%20v1.0.0-34304D?style=flat-square&logo=github)](https://github.com/brajesh31-dev/vapordeck-ui/releases/tag/v1.0.0) [![GitHub Packages](https://img.shields.io/badge/GitHub%20Packages-33445B?style=flat-square&logo=github)](https://github.com/brajesh31-dev/vapordeck-ui/pkgs/npm/vapordeck-ui) [![Original code: MIT](https://img.shields.io/badge/Original%20code%3A%20MIT-46554E?style=flat-square)](LICENSE)


# VaporDeck UI

Seven standalone Web Components that turn familiar controls into objects from a vaporwave desktop.

[**Open the gallery**](https://brajesh31-dev.github.io/vapordeck-ui/gallery/) · [**Try a control**](#quick-start) · [**Read the docs**](docs/README.md) · [**Release status**](docs/RELEASE.md)

</div>

![The VaporDeck gallery with a CD dial, equalizer and pool slider](gallery/title.jpg)

## Contents

- [Component catalog](#whats-on-the-deck)
- [Quick start](#quick-start)
- [How the controls work together](#how-the-controls-work-together)
- [Develop and verify](#develop-and-verify)
- [Documentation](#documentation)

## What’s on the deck?

| Component | Custom element | Interaction |
| --- | --- | --- |
| [CD-ROM jukebox](cd-dial/README.md) | `vapordeck-cd-dial` | Turn a holographic disc to switch tracks; click its center to play or pause. |
| [Equalizer](eq/README.md) | `vapordeck-eq` | Shape the jukebox’s sound while water reacts to the music. |
| [Pool slider](slider/README.md) | `vapordeck-pool-slider` | Drag to set a value and send a wave down the pool. |
| [Toggle](toggle/README.md) | `vapordeck-toggle` | Flip a desktop switch between two states. |
| [Cascade button](button/README.md) | `vapordeck-cascade-button` | Press a control styled like a retro error dialog. |
| [CRT tabs](tabs/README.md) | `vapordeck-crt-tabs` | Switch between displays on a row of miniature monitors. |
| [Agent status](agent-status/README.md) | `vapordeck-statue` | Show agent states with a rotating, animated WebGL bust. |

The standalone scripts carry their artwork and fonts. Components on one page share an animation clock, spring physics, and a Web Audio engine. The jukebox generates beats in the browser by default; a `tracks` folder is optional.

## Quick start

Copy [`toggle/toggle.js`](toggle/toggle.js) beside your HTML file. No package manager or bundler is needed for this example.

```html
<script src="./toggle.js" defer></script>
<vapordeck-toggle checked></vapordeck-toggle>
```

Each component’s guide lists the events, attributes, keys, and dimensions it supports. See [installation](docs/INSTALLATION.md) for the gallery and jukebox setups.

## How the controls work together

![Signal route panel showing input, spring, state, visual event and optional audio](docs/assets/signal-route.svg)

Use one component when all you need is a control. Load the jukebox and equalizer together when the EQ is meant to affect music from the deck. The controls share one runtime on the page, but the host still decides what a changed value means and where it's saved. Don't use sound, a rendered sparkle or a spring rebound as the only indication that a setting changed.

| Want to use | Try first | Useful evidence |
| --- | --- | --- |
| A control in another app | [Standalone toggle](toggle/README.md) | The host receives a meaningful state change even in silent mode. |
| An integrated playback demo | [CD dial](cd-dial/README.md) and [equalizer](eq/README.md) | The picked track and playback state are clear before adding optional music files. |
| The original desktop | [Full gallery](https://brajesh31-dev.github.io/vapordeck-ui/gallery/) | Touch/keyboard and window-scale interactions still work after deployment. |

Read [Architecture](docs/ARCHITECTURE.md) for runtime ownership and [Audio](docs/AUDIO.md) for interpreting sound and network behavior.

## Develop and verify

Use Node.js 24.2 or newer, Python 3, and Chrome or Chromium. Start a local server from the repository root:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [the local gallery](http://localhost:8000/gallery/). In another terminal:

```sh
node tools/build.mjs --check
node tools/docs.mjs --check
node tools/test.mjs
```

Set `CHROME` if the browser executable is not on PATH. Edit [`core.js`](core.js), [`src/`](src/), and [`tools/spec.mjs`](tools/spec.mjs), then regenerate with [the development guide](docs/DEVELOPMENT.md). Run `node tools/shot.mjs` only when refreshing the gallery image.

## Documentation

- [Architecture](docs/ARCHITECTURE.md): shared clock, sound, and generated standalone scripts.
- [Accessibility](docs/ACCESSIBILITY.md) and [compatibility](docs/COMPATIBILITY.md): keyboard, motion, graphics, and verification limits.
- [Testing](docs/TESTING.md), [privacy](docs/PRIVACY.md), and [checklist mapping](docs/PROJECT-CHECKLIST.md).
- [Releases](docs/RELEASE.md): what is live and what still needs verification.
- [Asset notices](NOTICE.md): embedded fonts, artwork, and optional audio.
- [Making of](making-of/README.md) and [agent skill](skills/vapordeck-ui/SKILL.md): design notes and the component workflow.
- [Contribute](CONTRIBUTING.md), [get support](SUPPORT.md), or [report a security concern](SECURITY.md).

Original code: [MIT](LICENSE). Fonts, artwork, and optional audio are covered separately in [asset notices](NOTICE.md).

Maintained by [Brajesh Kumar](https://github.com/brajesh31-dev). Part of the [Brajesh31 developer portfolio](https://brajesh31.com/).
