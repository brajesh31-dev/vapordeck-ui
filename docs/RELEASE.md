# Release process and status

[VaporDeck UI v1.0.0](https://github.com/brajesh31-dev/vapordeck-ui/releases/tag/v1.0.0) is the first stable GitHub release. The maintainer confirmed redistribution rights for the included assets and selected MIT for the original code; preserve the [separate asset notices](../NOTICE.md).

| Channel | What to use |
| --- | --- |
| GitHub Pages | [Live gallery](https://brajesh31-dev.github.io/vapordeck-ui/gallery/) tracks `main`; it is not a version-pinned release artifact. |
| GitHub Release | Use the [v1.0.0 downloads](https://github.com/brajesh31-dev/vapordeck-ui/releases/tag/v1.0.0) and check files against `SHA256SUMS`. |
| Local tarball | Install the downloaded unscoped archive with `npm install ./vapordeck-ui-1.0.0.tgz`; installing a local archive does not contact the public npm registry for this package. |
| GitHub Packages | [`@brajesh31-dev/vapordeck-ui@1.0.0`](https://github.com/brajesh31-dev/vapordeck-ui/pkgs/npm/vapordeck-ui) is published. Configure the scope for `npm.pkg.github.com` and authenticate as required. |
| GitHub-backed CDN | [Toggle script pinned to v1.0.0](https://cdn.jsdelivr.net/gh/brajesh31-dev/vapordeck-ui@v1.0.0/toggle/toggle.js). |
| Public npm and shadcn | The unscoped npmjs.com package and a hosted shadcn file registry are not currently available. Use a release archive or the standalone scripts instead. |

Before tagging a stable version:

1. Confirm rights for the code, artwork, embedded fonts, and optional tracks included in the repository snapshot. Preserve the corresponding notices.
2. Run generated-file checks and browser tests on the exact candidate commit.
3. Verify the hosted gallery and demos against that candidate.
4. Build downloadable archives, publish the exact tested tag, and re-download the assets to verify their SHA-256 checksums.
5. Verify each registry and versioned CDN independently. Do not claim npm or GitHub Packages publication without a compatible manifest, publishing access, and a successful consumer check.

Do not rewrite an existing tag or replace its published files. Publish a new version when a shipped defect needs a fix.
