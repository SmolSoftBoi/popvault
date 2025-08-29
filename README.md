# PopVault

iPad-first PWA for 3D catalogue and kiosk display. Built with Next.js 15, TypeScript, Tailwind, shadcn/ui, react-three-fiber, RxDB, and Workbox.

## Quick Start (Dev Containers)
1. Open in VS Code, run "Reopen in Container".
2. Copy `.env.example` to `.env` in project root.
3. Run `yarn dev` (auto-run in devcontainer). App: http://localhost:3000 CouchDB: http://localhost:5984.

## PWA on iPad (Safari)
- Open http://localhost:3000 (or deployed URL), Share → Add to Home Screen.
- For kiosk: open app, toggle Enter Kiosk. Use Guided Access on iPad for full kiosk lock.

## Offline and Sync
- Offline-first via Workbox. GLB/images cached; API POSTs use background sync.
- Local-first data with RxDB in IndexedDB; live replication to CouchDB if available.

## Folder Structure
- apps/web: Next.js app (App Router), components, lib, public assets
- .devcontainer, docker-compose.dev.yml: containerized dev environment + CouchDB

## Models
- Place GLB/USDZ under `apps/web/public/models`.

## License
MIT
# popvault
PopVault is your ultimate digital showcase for collectibles. It features an interactive 3D catalogue, re-arrangeable grid, and kiosk display mode. Organise, present, and explore your collection beautifully — online or offline — with seamless sync and a display that truly does it justice.
