# Architecture

| Path | Responsibility |
| --- | --- |
| [core.js](../core.js) | Custom-element base, shared clock, spring physics, drawing helpers, event bus, and audio engine. |
| [src](../src) | Hand-authored component implementations. |
| [tools/spec.mjs](../tools/spec.mjs) | Component identity, public examples, metadata, and the plates each component embeds. |
| [tools/build.mjs](../tools/build.mjs) | Stamps component source, shared runtime, fonts and artwork into standalone browser scripts. |
| [tools/docs.mjs](../tools/docs.mjs) | Regenerates component documentation and discovery metadata. |
| [gallery](../gallery) | The desktop-style gallery. |
| [art](../art), [fonts](../fonts), [audio](../audio) | Visual sources, portable font resources and separate optional MP3 tracks. |

A standalone script registers its custom element. Multiple controls can coordinate through the shared browser runtime. Canvas and WebGL handle visuals; interaction is exposed through controls, roles, keys, and events documented in the component guides. The jukebox does not need a backend.
