// Demo build (VITE_DEMO=1) — what runs on the GitHub Pages deployment.
//
// Pages can only serve static files, so there is no API: passkey sign-in, per-profile sync
// and the admin dashboard all need the Node backend and are simply not part of a demo build.
// The app therefore stays in guest mode (everything in localStorage) and boots with a seeded
// example history (demoSeed.js), so the charts, heatmap, streaks and "last time you lifted…"
// pre-fills have something to show instead of an empty shell.
//
// Only these three constants are shared with normal builds: Vite replaces VITE_DEMO at build
// time, so the demo-only UI folds away and the seed generator — imported dynamically — never
// lands in a self-hosted bundle.
export const DEMO = import.meta.env.VITE_DEMO === '1'
// Personal build (VITE_DEMO=1 plus VITE_PERSONAL=1): the same browser-only app, for one person's
// real training on a static host. No example history is seeded and the screens don't call it a demo.
export const PERSONAL = DEMO && import.meta.env.VITE_PERSONAL === '1'
// The app's name on screen. A fork names itself at build time (VITE_APP_NAME); openGym otherwise.
export const APP_NAME = import.meta.env.VITE_APP_NAME || 'openGym'
export const DEMO_SEEDED = 'gym_demo_seeded_v1'
export const REPO = 'https://gitlab.com/DuarteSantos8/opengym'
