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

## Runtime handoff

```mermaid
flowchart LR
    Source["Hand-authored element + shared core + media plate"] --> Build["Standalone script / public tag"]
    Spec["Contract in tools/spec.mjs"] --> Build
    Spec --> Docs["Demo HTML / component guide / registry"]
    Input["Pointer or keyboard"] --> Control["Control state"]
    Control --> Runtime["Shared clock, spring and draw"]
    Control --> Host["Documented event for the host"]
    Control --> Audio["Optional shared Web Audio"]
    Audio --> EQ["Jukebox and EQ coordinate on one page"]
```

Each generated script carries the appropriate plates, fonts and runtime. When more than one component runs on a page, the shared clock and sound engine are not owned by any single control's visual frame. The jukebox and EQ coordinate through the shared runtime; the integrating page owns any application state that receives events. The generator is separate from the rendering lifecycle: change the specification if you need documents and demos to agree, rather than editing stamped scripts by hand.

## Compatibility boundaries

- The private checkout, the static Pages preview, a local release archive and a scoped registry version are separate things. Do not infer that a preview deploy changes a release.
- The gallery shows multiple actively animated controls. If a consuming app only needs one straightforward setting, verify with only that component loaded and use the component's exposed change states instead of polling its drawing.
- Optional MP3 files are separate from self-generated audio. Keep rights and deployment assumptions explicit. Use the [audio guide](AUDIO.md) before altering a host's media behavior.
- Keep a reproducible test that observes real values (for example, toggle state) rather than comparison by visual appearance alone. See [Testing](TESTING.md).
