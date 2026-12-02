# Meniskus Chemistry

An introductory chemistry study app in seven chapters, built around its own UI language called **Meniskus**: every chapter is a test tube, and the liquid level rises as you learn.

**Live:** https://meniskus-chemistry.pages.dev

![Meniskus Chemistry](docs/screenshot.webp)

## Features

- **7 chapters:** introduction to chemistry, hazardous substances (GHS, H and P statements), toxicology (LD₅₀), atomic structure, isotopes, ions, electron configuration.
- **Quiz:** 78 questions plus calculations generated with fresh numbers every time. Questions you have not answered correctly yet come first.
- **Flashcards:** 50 cards. The question is on top and the answer is under the liquid; pour it off to check yourself.
- **Lab:** 6 interactive tools: build an atom, turn an atom into an ion, fill electron configurations step by step, calculate relative atomic mass from isotopes, an LD₅₀ calculator and an excited state demo.
- **Progress:** reading, quiz and card progress per chapter, quiz history and your settings, all kept in the browser.
- Light and dark theme, works on phones, respects reduced motion.

## What is different from the hosted version

There is also a Slovenian version of the app, used with a sign-in that syncs progress to an account. This open source version:

- is in English,
- has **no sign-in, no backend and no API calls**: progress is stored only in `localStorage`, under the key `meniskus.en.v1`,
- contains no keys, tokens or personal data.

## Run it

No build step is needed to use it. Open `index.html` in a browser.

To rebuild after editing the sources:

```bash
node build.mjs
```

This writes `index.html` (standalone) and `site/index.html` (with meta tags for static hosting). `site/` can be deployed as is to any static host. Set `SITE_URL` to change the canonical URL:

```bash
SITE_URL=https://example.com/ node build.mjs
```

## Structure

| Path | What it is |
|---|---|
| `src/content.js` | chapters, questions, flashcards, elements |
| `src/app.js` | views, quiz, cards, lab widgets, progress |
| `src/styles.css` | the Meniskus UI language |
| `src/shell.html` | page frame: header, footer, navigation |
| `build.mjs` | puts everything into one HTML file |
| `site/` | ready to deploy static site |

Plain HTML, CSS and JavaScript. No framework and no dependencies.

## The Meniskus design language

Three materials: **porcelain** (plates that carry content), **borosilicate** (glass drawn with a double wall and an engraved scale) and **solution** (colour is always a liquid with a surface). Progress is a liquid level, buttons fill on press, a correct answer fizzes and a wrong one leaves a precipitate. The palette is seven real aqueous solutions, one per chapter. The full description is in the app under *About the Meniskus design*.

## License

MIT, see [LICENSE](LICENSE).
