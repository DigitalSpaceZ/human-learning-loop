# How the librarian got her look

The library's AI needed a face for the website: realistic, a little futuristic. She was designed in words first and is one prompt, not a picture yet. The choice that shaped her: one bold technical detail and everything else ordinary, so that she reads as a person before she reads as a machine.

## From your words to the work

| Day | You said | Taken as | What came of it |
| --- | --- | --- | --- |
| Dec 16 | "realistic, with a feeling of technology" | a photo of a person, not a robot | portrait, 85 mm lens, one glowing detail |
| Dec 16 | "make the clothes dark blue" | the coat only | "charcoal grey" became "dark navy" |

## How it was made

1. Claude Opus 5.5 wrote the prompt by hand. No image model has run, so nothing was paid.
2. Every part of the look went into one of five slots: person, clothes, object, place, camera.

## The prompt

```
Photorealistic portrait of a librarian in her forties, dark navy coat with thin light lines,
holding a glass tablet, quiet reading room, soft window light, 85mm lens.
```

- "Photorealistic" and "85mm lens" make it look like a photo. Take them out and most models drift into illustration.
- "thin light lines" and "glass tablet" carry all of the technology. A third detail would make her a science-fiction figure.

## Choices

- **A person, not a robot.** Turned down: a transparent android. It said "technology" at once, but nobody would ask it for a book.

## Open

- Untested: no picture yet. Her face will differ from picture to picture until a reference image is fixed.
- To change it, say: "Warmer, like late afternoon" (colour temperature). "Further away, show the shelves" (wide shot). "Keep exactly this face in the next one" (reference image).

## Questions

**Why her forties?** Nothing in your words asked for it. It was picked to look experienced. Say an age if you want another one.
