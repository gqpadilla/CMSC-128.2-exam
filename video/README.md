# CMSC 128.2 — Interactive Exam Video

A narrated, interactive review of all four study guides: ERP fundamentals, the six ERP options, ERP histories, the case studies, the coffee-shop scenario, practice essays, digital marketing, chatbot platforms and CASE tools.

- 14 chapters · 144 scenes · 22 quiz checkpoints · about 99 minutes of narration
- Narration: the macOS "Samantha" voice

## Watch it

Open `index.html` in Chrome, Safari or Edge.

If a browser refuses to play the audio from a double-clicked file, serve the folder instead:

```bash
node build/serve.js 8765
```

Then open http://localhost:8765.

**Controls:**

| Key | Action |
| --- | --- |
| Space | Play / pause |
| ← → | Step back or forward one idea |
| Shift + ← → | Previous / next scene |
| M | Show or hide the chapter menu |
| C | Captions on / off |
| F | Fullscreen |
| 1–4 | Answer a checkpoint |

The video remembers where you stopped.

## Edit it

- The script lives in `js/ch*.js`. Each scene has `beats`: one narration line per beat. On-screen elements marked `data-b="n"` appear on beat `n`.
- After changing narration, regenerate the audio:

  ```bash
  node build/tts.js
  ```

  Only new or changed lines are re-recorded.
- To use another voice or speed:

  ```bash
  node build/tts.js --voice Daniel --rate 175
  ```

  Run `say -v '?'` to list the voices installed on your Mac.
- To fix a mispronounced word, add it to the `SAY` list in `build/tts.js`. Captions keep the real spelling.
- To check what the voice will read without generating audio:

  ```bash
  node build/tts.js --dry
  ```
