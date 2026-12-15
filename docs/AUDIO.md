# Audio, tracks, and the equalizer

VaporDeck uses one shared sound engine for components on a page. The jukebox can synthesize tracks locally without any MP3s. The equalizer changes the shared sound graph; a standalone equalizer without a playing source can still change settings but will not generate a song. In presentations and recordings, provide a textual or visual cue in addition to audio.

## Two track sources

| If you want | Configure | Verify |
| --- | --- | --- |
| A self-contained demo | Omit `tracks` on [the CD dial](../cd-dial/README.md). | Start from a click/key as needed; change tracks and check that state advances with synthesized playback. |
| Licensed external tracks | Set `tracks="audio/"` and provide `trk-01.mp3` through `trk-05.mp3` over HTTP. | Verify each resource URL, playback after a gesture and the final deployed origin. Check terms before redistributing. |
| Silence while testing state | Set `VaporDeckSound.muted = true` after loading the standalone script. | Confirm State/track interactions remain useful without the optional audio. |

Do not change all these variables at once: prove the default synth behavior first, then add tracks to the same page and verify the requested path. A muted page, a browser that is waiting for a gesture, a nonexistent MP3 and CSS rendering are different situations. If you use an external host, its CORS policy, the consumer's Content Security Policy, and the applicable usage rights are separate constraints.

Only treat the owning app's data/controls as a guarantee. The library does not check whether the person is allowed to distribute a track or act as host audio storage. See the [asset notices](../NOTICE.md) before shipping the embedded media or artwork.
