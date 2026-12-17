# DetectiveByte

A Flutter detective companion for media literacy and learning about AI. Byte helps users inspect images, ask questions and consider evidence before reaching a conclusion.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/figures/desk-dark.svg">
  <img alt="Pixel illustration of a detective's desk with an open notebook, photograph, lamp and magnifying glass." src="docs/figures/desk-light.svg" width="760">
</picture>

<sub>Documentation illustration · <a href="docs/figures/draw_desk.cjs">figure source</a></sub>

## Investigations

- **Picture cases:** a small bundled set of media-literacy exercises with clues and explanations.
- **Live image investigation:** sends an image to an external analysis service for observations and questions, rather than a definitive authenticity verdict.
- **Companion:** character animations, speech, progress tracking and desktop overlay support.
- **Browser integration:** a browser extension and local bridge for handing off video links.

<img src="assets/byte/idle.png" alt="Existing Detective Byte character asset" width="112">

## Source

| Directory | Contents |
| --- | --- |
| [`lib/companion/`](lib/companion/) | Character state, animations and interface |
| [`lib/investigation/`](lib/investigation/) | Picture cases and investigation flow |
| [`lib/services/`](lib/services/) | Storage, media analysis and desktop integration |
| [`browser_extension/`](browser_extension/) | Browser integration |
| [`test/`](test/) | Flutter tests |

## Development

Requires Flutter with Dart SDK compatible with `^3.12.2`.

```sh
flutter pub get
flutter test
flutter run
```

This is a development project. The live analysis service is external; availability and analysis accuracy are not guaranteed. Live image analysis uploads the selected image, so avoid sending sensitive or personal images. The bundled cases are separate from the live analysis service.

[License](LICENSE)
