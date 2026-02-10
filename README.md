# Epics

Simple full-stack authentication demo (React client + Express server).

## Quick start

- Install dependencies for both packages:

```bash
npm run install-all
```

- Run both server and client in development:

```bash
npm run dev
```

Or run separately:

```bash
cd server && npm install && npm start
cd client && npm install && npm start
```

## Server
- Uses a file-based `data.json` (no external DB required).
- Configure secrets in `server/.env` (e.g. `JWT_SECRET`, `PORT`).

## Client
- The client proxies API requests to the server via the `proxy` setting in `client/package.json`.

## Notes
- `.gitignore` excludes `node_modules`, build artifacts, and `.env` files.
- To push to GitHub: `git push origin main` (this repository is already linked to your remote).
