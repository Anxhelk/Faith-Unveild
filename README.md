
# Faith Unveiled — Interactive Prayer & Promise Cards

## Quick start
```bash
npm i
npm run dev
```

- **Upload PDF**: Click the button in the header to add your declarations. The parser looks for paragraphs that start with **"I DECLARE"** or are followed by **"This is my declaration."**
- **Draw**: Tap the deck to animate and reveal a card.
- **Share**: Use the Web Share API on mobile or copy to clipboard on desktop.

## Chromosome to Atom (`/dna/`)

A standalone, scroll-driven 3D model of how DNA is packed, served at `/dna/` (source: `public/dna/index.html`, one self-contained file).

- **Scroll down** to zoom in through seven scales: chromosome → chromatin loops → chromatin fibre → nucleosome → double helix → nucleotides → single atoms. **Scroll up** to zoom back out.
- **Drag** to rotate. The ruler on the left and the +/− buttons jump between scales; arrow keys work too.
- **Explore the parts** at each scale: pick a part (centromere, histone octamer, major groove, phosphate group, adenine, hydrogen bonds, ...) to highlight it and read what it does. At the atomic scales you can point at any atom, switch between ball-and-stick and space-filling, and colour by element or by part.

It uses three.js from a CDN and needs no build step. The atomic coordinates are ideal B-form DNA (generated with Open Babel); the larger scales are schematic and drawn to scale in nanometres.

## Tech
- React + Vite
- Tailwind CSS
- Framer Motion
- pdfjs-dist

## Files
- `src/data/promises.json` — 120 pre-populated promises (paraphrased + references).
- `src/utils/pdf.js` — client-side PDF text parsing into card entries.
- `src/components/*` — `Deck` (stack + animation), `Card` (display + actions).

> Fonts: Playfair Display (serif), Montserrat (sans).
