# Organic Connections · Final jury presentation

The presentation for our final jury on 17 December 2026 (Howest, Digital Design and Development, bachelor's thesis, Team 18). Organic Connections is an interactive installation we designed for ARCHITECT@WORK Kortrijk 2027.

**Live: https://pixie-paw.github.io/organic-connections-jury/**

Made by Halim Yalcinkaya and Irina Moldovan.

## How to use the presentation

- **Right arrow**, **Space** or **Page Down**: next slide. **Left arrow** or **Page Up**: back.
- To jump to a slide, type its number and press **Enter**.
- The address shows the slide you're on (`#5` is slide 5), so you can refresh or share a link to one slide.
- Every slide is drawn at 1920 × 1080 and scaled to fit the screen. On a 1920 × 1080 projector it's shown at its real size. Press **F11** (or **Ctrl + Cmd + F** on a Mac) for full screen.

## How it's built

The slides were designed in Figma first (page "Final jury"), then rebuilt here in code, one slide at a time, so the text is real text. Each slide has its own file in `src/slides/`, named after its Figma frame, and is laid out with the same sizes and positions as in Figma.

- Built with [Solid](https://www.solidjs.com/) 1.9.17 and [Vite](https://vite.dev/) 7.
- Fonts: Bricolage Grotesque and Inter, through Fontsource (SIL Open Font Licence).
- The 3D walkthrough on slide 15 is Halim's site, shown in a frame: https://abhyka.github.io/architects-work/

## What's in the repository

| Folder or file | What it is |
|---|---|
| `src/slides/` | One file per slide, plus `index.ts` with the order of the slides |
| `src/components/` | The stage that scales the slides, the deck with the keys, and parts every slide shares (wordmark, tags) |
| `src/state/deck.ts` | Which slide is showing |
| `src/styles/deck.css` | Colours, fonts and the shared parts |
| `public/` | Images and drawings exported from Figma, in a folder per slide |
| `.github/workflows/pages.yml` | Puts the website on GitHub Pages |

## Run it on your own computer

You need [Git](https://git-scm.com/) and [Node.js](https://nodejs.org/) 22 or newer (npm comes with it).

Download the project and install the packages once:

```bash
git clone https://github.com/pixie-paw/organic-connections-jury.git
cd organic-connections-jury
npm install
```

Then start it:

```bash
npm run dev
```

and open http://localhost:4030. Changes show up right away. Stop it with Ctrl + C. If port 4030 is already taken, an older copy is still running: stop that one first.

To see the built website the way GitHub Pages shows it:

```bash
npm run build
npm run preview
```

## How the live site is updated

Every push to `main` runs [.github/workflows/pages.yml](.github/workflows/pages.yml): it builds the presentation and puts it on GitHub Pages. It takes about a minute. You can follow it in the Actions tab.

## Credits

- The photos of the fair come from the ARCHITECT@WORK brief.
- The pebbles and cactus photos on slide 11 are from Unsplash, by Jarren Simmons and Sebastian Schuster (Unsplash Licence).
