# craftorio-demo-split

A tiny bill splitter in two folders, used to test Craftorio on a project with nothing runnable at the root.

- `backend/`: the money math (`backend/src/split.js`), unit tests with `node --test`: `cd backend && npm test`.
- `frontend/`: a small server that renders the pages (`frontend/src/page.js`), Playwright E2E scenarios over HTTP: `cd frontend && npm ci && npm run e2e`.

CI (`.github/workflows/ci.yml`) runs both on every pull request and on main.
