# 🔥 Emberfall

**▶ Play now: https://medjidovakamilla-a11y.github.io/emberfall/**

*A tale of the fading flame* — a 2D top-down fantasy RPG that runs in the browser.
English and Russian, desktop and mobile.

The Great Ember that kept the land warm is fading, and monsters creep out of Thornwood Forest at night.
Start in Ashford Village, talk to Elder Bram, and set out on the road east.

> **Status:** early prototype (v0.2). Graphics are placeholder shapes.

## How to play

| | Keyboard | Phone / tablet |
|---|---|---|
| Move | Arrows / WASD | On-screen arrows |
| Talk / look | E / Space / Enter | **A** button |
| Language | L or the 🌐 button | 🌐 button |
| Menu | Esc | ☰ Menu |

Progress is saved automatically in your browser.

## Roadmap

- [x] Stage 1 — project setup, auto-publishing to GitHub Pages
- [x] Stage 2 — Ashford Village, walking, dialogs, EN/RU, saving, touch controls
- [ ] Stage 3 — turn-based battles, enemies, XP and levels
- [ ] Stage 4 — the adventure: village → forest → cave → boss, inventory
- [ ] Stage 5 — music, sound, real pixel art, polish
- [ ] Stage 6 — release on itch.io

## Run it yourself

```bash
npm install
npm run dev      # play locally at http://localhost:5173
npm run build    # production build in dist/ (upload this to itch.io as a zip)
```

Built with [Phaser 3](https://phaser.io) and [Vite](https://vitejs.dev).

## Project layout

```
src/
  main.js              game setup
  i18n.js              all game text (English + Russian)
  save.js              saving / loading
  tiles.js             map tile legend
  maps/village.js      Ashford Village map (editable text grid)
  scenes/              Boot (placeholder art), Menu, Village
  ui/                  dialog box, touch controls
```
