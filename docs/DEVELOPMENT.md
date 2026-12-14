# Development and checks

Use Node.js 24.2 or newer, Python 3, and Chrome or Chromium. Start a loopback static server from the repository root. Set `CHROME` to your browser executable if it is not auto-detected.

1. Edit the source under [src](../src), the common runtime in [core.js](../core.js), or the component metadata in [tools/spec.mjs](../tools/spec.mjs).
2. Run `node tools/build.mjs` and `node tools/docs.mjs` to regenerate the standalone scripts and component documentation.
3. Run `node tools/build.mjs --check` and `node tools/docs.mjs --check` to catch drift.
4. Run `node tools/test.mjs` with the local server available.
5. Verify semantic input on the changed control. Refresh the gallery image with `node tools/shot.mjs` only if the image no longer represents the project.

Do not edit generated component scripts as the primary source. See [CONTRIBUTING](../CONTRIBUTING.md) for change scope and asset notices.
