# DreamRoom Designer

[![License: MIT](https://img.shields.io/badge/License-MIT-2ea44f.svg)](LICENSE)

[![Build and checks](https://github.com/Dev-belani15/dreamroom-designer/actions/workflows/ci.yml/badge.svg)](https://github.com/Dev-belani15/dreamroom-designer/actions/workflows/ci.yml)

**Design a room, move furniture, experiment with color and export the result — directly in your browser.**

![Next.js](https://img.shields.io/badge/Next.js-000000?logo=nextdotjs&logoColor=white) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white) ![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=black) ![Zustand](https://img.shields.io/badge/Zustand-State-6366F1) ![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF) ![Local First](https://img.shields.io/badge/Local--First-2ea44f)

[**Open live application**](https://dreamroom-designer.embarko.app/)

## Features

- **Interactive room canvas** — select, move, rotate, flip, resize and layer furniture in a visual room.
- **Room customization** — choose a space, adjust room dimensions and experiment with walls, flooring and color palettes.
- **Furniture library** — browse objects by category, add pieces, duplicate them or remove them.
- **Editing controls** — pan, zoom, fit to screen, undo and redo operations.
- **Creative exploration** — randomize a layout to try alternate designs.
- **Local saves & PNG export** — preserve room designs in browser storage and download the current room as an image.

## Tech stack

- Next.js and React for the application structure
- TypeScript for typed room data and editing logic
- Zustand for state, history and room interactions
- Framer Motion for interface transitions
- SVG-based room artwork and html-to-image for export
- Tailwind CSS and Lucide icons

## Getting started

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`.

```bash
npm run build
npm run start
```

## Project structure

- `app/page.tsx` — editor interface and controls
- `app/rooms.ts` — room state, layouts and geometry
- `app/art.ts` — furniture and visual artwork
- `app/canvas.css` and `app/style.css` — canvas and interface styling

## Privacy

Design saves are browser-local. Clearing browser storage may remove saved rooms; export designs you wish to keep. No API keys are required for the editor.

Created by [Dev Belani](https://github.com/Dev-belani15).

## Project guidelines

[Contributing](CONTRIBUTING.md) · [Security policy](SECURITY.md)

## License and attribution

Original source code and documentation: [MIT License](LICENSE). Third-party assets and media retain their respective terms; see [NOTICE.md](NOTICE.md).
