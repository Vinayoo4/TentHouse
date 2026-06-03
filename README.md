# SALTEDHASH Community PWA

A standalone branded Progressive Web App for micro-entrepreneurs and herbal living communities.

## Architecture

- **Frontend**: Vue 3 + Vite. Built as a PWA, supports caching, offline fallback, and local drafts.
- **Backend**: Express. Uses JWT for authentication.
- **Storage**: JSON-first storage (no external database). Local-first offline features.

## Setup

1. Install dependencies and build both projects:
   ```bash
   npm run build
   ```

2. Start the application:
   ```bash
   npm start
   ```

The application will run the backend on port 3000 and serve the compiled frontend from `frontend/dist`.

## Development

Run frontend dev server:
```bash
cd frontend
npm run dev
```

Run backend dev server:
```bash
cd backend
npm run dev
```

## Features

- **PWA**: Installable, works offline, caches resources with Service Worker.
- **Auth**: Implements custom salted hashes for users.
- **Offline Drafts**: Allows creating posts while offline, syncs them when reconnected.
- **Admin & Community Flows**: Post questions/wins, create guides.

## Testing

Backend unit tests can be executed via:
```bash
cd backend
npm test
```
