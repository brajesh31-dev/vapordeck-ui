# Installation

## Copy a standalone component

Open a [component guide](../README.md#whats-on-the-deck), copy its generated browser script, and reference it from your page with a classic `script` tag. The generated files include the shared runtime, artwork and fonts used by that component. Import only one copy of a component on a page.

## Run the gallery

From the repository root, run `python3 -m http.server 8000 --bind 127.0.0.1` and open `http://127.0.0.1:8000/gallery/`. The [public gallery](https://brajesh31-dev.github.io/vapordeck-ui/gallery/) is the GitHub Pages deployment.

## Add audio to the CD dial

Without a `tracks` attribute the jukebox synthesizes beats. For your own music, set `tracks="audio/"` and supply `trk-01.mp3` through `trk-05.mp3` in that folder. Only use tracks you have rights to host. The browser may require a user gesture before audio starts. See the [CD-ROM jukebox guide](../cd-dial/README.md) for controls and events.
