# Compatibility and limits

| Capability | Where it matters | What to verify in your host |
| --- | --- | --- |
| Native custom elements | The generated standalone scripts define their individual tags. | Load the script once, before assigning element properties that depend on registration. |
| Canvas and WebGL | Controls draw most visual surfaces with Canvas; graphics-heavy scenes can use WebGL. | On a target device, check startup, render mode, and whether output remains usable without graphics acceleration. |
| Web Audio | Jukebox, equalizer, and synthesized effects | Activate with keyboard or pointer; ensure mute and no-audio paths do not block the task. |
| Component sizing | Components are painted at documented dimensions; the standalone demo scales to fit. | Narrow and high-zoom layouts need testing in the consumer instead of assuming a responsive initial size. |
| Local scripts and licensed media | Embed compiled scripts; optional tracks load separately. | Try the default sound first. Do not share third-party asset terms as though they were the original code license. |

The tested baseline is Chromium with synthetic keyboard and touch coverage, not a certified cross-browser or real-device matrix. Prefer native input as a fallback when a stylized custom element is essential to consent, form submission or uninterrupted operation. See [Accessibility](ACCESSIBILITY.md) for keyboard and motion checks.
