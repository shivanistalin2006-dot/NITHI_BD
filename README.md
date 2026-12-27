# Birthday Surprise Website for My Darling 💙🐼🐧

A personalized, dreamy baby-blue kawaii birthday surprise website built with React, Vite, Framer Motion, Lucide React, and Canvas Confetti.

## Features
- **Welcome Screen**: Animated panda & penguin holding hearts with floating clouds, stars, hearts, and floating emoji animations.
- **Birthday Wish**: Celebratory balloons, confetti, sparkles, and birthday cake displayed for exactly 5 seconds before transitioning.
- **Interactive Cake Cutting**: Drag the kawaii knife across the cake (mouse or touch) or use the accessible button to slice the cake into two halves.
- **Dedicated Video Memory Player**: One large responsive baby-blue glowing video player preserving full original duration with `preload="metadata"`, play/pause, volume, progress bar, and fullscreen controls.
- **Continuous Background Music & Floating Control**: Starts after the first interaction on the Welcome screen and keeps playing simultaneously while the silent personal video plays, pauses, or ends, controllable anytime from the cute floating music/mute button across all sections.
- **Personal Birthday Letter**: Animated envelope opening to reveal a scrollable stationery letter.
- **Official Lifetime Darling Certificate**: Ornate certificate with an unclickable escaping **NO** button, playful popup, and celebratory **YES** contract signing.
- **Final Surprise**: Animated hugging panda & penguin, gentle kiss rain, floating hearts, confetti, and heartfelt finale.

## Quick Start
```bash
npm install
npm run dev
```

## Adding Your Personal Video & Music
- **Video**: Save your personal silent video at `public/assets/videos/darling-video.mp4`
- **Background Music**: Save your birthday song at `public/assets/music/birthday-music.mp3`

## Production Build & Deployment
```bash
npm run build
npm run preview
```
- **Vercel**: Import the repo and deploy (Framework Preset: `Vite`, Build Command: `npm run build`, Output Directory: `dist`).
- **GitHub Pages**: Already configured with `base: './'` in `vite.config.js`; publish the `dist/` folder via GitHub Actions or `gh-pages`.
