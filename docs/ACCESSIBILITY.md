# Accessibility and compatibility

Use the component guides for keyboard commands and semantics. Start with Tab to reach interactive controls. The jukebox, toggle, slider and tabs each document their own keys. Audio playback may require a click or key press.

The project reduces some particles and effects when `prefers-reduced-motion` is set. That does not remove all movement: springs and transitions remain. Keep the controls on a light background where possible, and check contrast when embedding the artwork elsewhere.

The project’s documented baseline is headless Chromium with simulated touch and keyboard input. That is not a claim about physical devices, screen readers, Firefox, or Safari. Components are drawn at specified sizes; test any scale or zoom you use. A graphics-dependent effect may need WebGL support.
