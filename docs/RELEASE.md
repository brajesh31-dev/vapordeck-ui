# Release process and status

The first proposed stable version is **1.0.0**. The maintainer confirmed asset redistribution rights and selected MIT for the original code; preserve [separate asset notices](../NOTICE.md).

GitHub Pages is the [live preview](https://brajesh31-dev.github.io/vapordeck-ui/gallery/). Review the [Pages workflow](../.github/workflows/pages.yml) and its runs separately from the [GitHub Releases list](https://github.com/brajesh31-dev/vapordeck-ui/releases). A successful Pages job does not establish a package or tagged release.

Before tagging a stable version:

1. Confirm rights for the code, artwork, embedded fonts, and optional tracks included in the repository snapshot. Preserve the corresponding notices.
2. Run generated-file checks and browser tests on the exact candidate commit.
3. Verify the hosted gallery and demos against that candidate.
4. Build downloadable archives, publish the exact tested tag, and re-download the assets to verify their SHA-256 checksums.
5. Verify each registry and versioned CDN independently. Do not claim npm or GitHub Packages publication without a compatible manifest, publishing access, and a successful consumer check.

Do not rewrite an existing tag or replace its published files. Publish a new version when a shipped defect needs a fix.
