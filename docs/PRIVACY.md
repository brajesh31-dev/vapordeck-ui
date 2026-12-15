# Privacy and host boundaries

VaporDeck is a static component library. It does not provide accounts, a music upload backend, or per-user cloud storage. The bundled library emits UI events and generates audio locally. Loading optional MP3s makes ordinary requests to the host configured by the consumer; it is not an upload. CDN distribution and the hosted demo involve their respective network providers.

Treat the host as responsible for any tracking, consent, analytics, cross-origin asset configuration or persisted settings it adds. Do not publish private audio or unlicensed visual material in a reproducible issue. Use synthetic audio or an example you have rights to share; see the [asset notices](../NOTICE.md) for distribution and [security reporting](../SECURITY.md) for sensitive issues.
