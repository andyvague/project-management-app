# AGENTS.md

## Cursor Cloud specific instructions

### Architecture
This is a **Monkeybrains Project Management** monorepo with Yarn workspaces:
- **Backend** (`backend/`): Express + Sequelize + PostgreSQL on port 5000
- **Frontend** (`frontend/`): React + Vite + MUI on port 3000

### Running services
1. **PostgreSQL**: Must be running on port 5432 before the backend starts. Start with `sudo pg_ctlcluster 16 main start`.
2. **Backend**: `yarn workspace backend dev` (port 5000). Auto-syncs DB models on startup in development mode (`sequelize.sync({ alter: true })`), so no manual migration step is needed.
3. **Frontend**: `VITE_API_URL=http://localhost:5000 yarn workspace frontend dev` (port 3000). The `VITE_API_URL` env var is required when running outside Docker so the Vite proxy targets `localhost:5000` instead of the Docker service name `backend:5000`.

### Non-obvious caveats
- **No lockfile**: The main project has no `yarn.lock` committed, so `yarn install` resolves fresh each time.
- **Backend `.env` required**: Copy `backend/env.example` to `backend/.env` and set `DB_USER=postgres`, `DB_PASSWORD=password`, `DB_HOST=localhost`. Without this file, the backend falls back to defaults that also work (user `postgres`, password `password`, host `localhost`).
- **ESLint config missing**: `frontend/package.json` has a `lint` script, but no `.eslintrc` file exists in the repo. The lint command fails with "couldn't find a configuration file".
- **No test files**: `backend/package.json` has a `test` script (`jest`), but no test files exist. Running `yarn workspace backend test` exits with code 1 ("No tests found").
- **Dashboard "+ New Task" button**: Routes to `/tasks/new` which is a 404. Task creation works from inside a project detail page via "+ Add Task".
- There is also a separate **MDU project** in the `MDU project managment /` directory (note the trailing space). It is independent and uses SQLite — not required for the main app.

### Useful commands
See `package.json` scripts. Key commands:
- `yarn dev` — starts both backend and frontend concurrently
- `yarn workspace frontend build` — production build of frontend
- `yarn workspace backend test` — run backend tests (currently no test files)
- `yarn workspace frontend lint` — run ESLint (currently no config file)
