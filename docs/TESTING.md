# Verification and troubleshooting

| Gate | Run | Evidence |
| --- | --- | --- |
| Generated files | `npm test` | Standalone scripts, component metadata and documentation match the canonical generators. |
| Docs links | `node tools/check-docs.mjs` | Existing local links and headings, rather than external network availability. |
| Browser | Serve the checkout with Python, then `CHROME=/path/to/chromium npm run test:browser -- http://127.0.0.1:8000/gallery/` | The exercised gallery and component input paths in Chromium. |
| Package shape | `npm pack --dry-run` | Current archive contents; not registry publication. |
| Hosting | Open the [Pages gallery](https://brajesh31-dev.github.io/vapordeck-ui/gallery/) and check the exact [workflow run](https://github.com/brajesh31-dev/vapordeck-ui/actions/workflows/pages.yml). | Served files are current; it does not imply a release or npm version. |

Compare a browser issue on the original standalone route and in the gallery first, then in your host. Record exact scripts loaded, route, width, browser and actual audio/motion settings. For missing optional tracks, open the requested URL and distinguish audio policy from a missing file. For a lost UI state, listen to the corresponding component event before diagnosing the animation. For a narrow-screen issue, verify keyboard focus and accessible name along with visible clipping.

Do not backfill a release result from main. Write down the commit, workflow or exact files you tested. For recurring framework or device issues, include a minimal example rather than a full host application.
