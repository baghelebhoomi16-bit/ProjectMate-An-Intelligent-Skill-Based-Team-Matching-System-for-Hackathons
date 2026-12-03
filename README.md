# ProjectMate

**An Intelligent Skill-Based Team Matching and Collaboration Platform.**
ProjectMate analyses a project team, detects the skills it is missing, ranks candidates with an explainable weighted score, and lets leaders and candidates chat in real time before the candidate joins. Everything (profiles, requests, chats, team history) is stored in PostgreSQL.

| Layer | Stack |
|---|---|
| Client | React 18 · Vite · Tailwind CSS · shadcn/ui · TanStack Query · Zustand · socket.io-client |
| Server | Node.js 22+ · Express · Socket.io · Prisma · Zod |
| Database | PostgreSQL 16 (Docker) |
| Tests | Vitest · Testing Library · Supertest · Playwright |

---

## Repository map
| Path | What lives there | Docs |
|---|---|---|
| `client/` | React single-page app | `client/readme.md` |
| `server/` | REST API, Socket.io gateway, matching engine, Prisma schema | `server/readme.md` |
| `e2e/` | Playwright end-to-end specs | `e2e/readme.md` |
| `docs/` | Architecture, API, ER diagram, algorithm notes, test plan | `docs/readme.md` |
| `scripts/` | Bootstrap and DB helper scripts | `scripts/readme.md` |
| `.github/` | CI/CD workflows | `.github/readme.md` |

Every directory has its own `readme.md` (what is here) and `implementation.md` (how it is built).

---

# Step-by-Step Guide: Setup → Database → Run → Test

This guide has two parts. **Part A** builds the repository from nothing (use it if you are creating the code from the specification). **Part B** runs the project once the code exists (use it after cloning). Commands are for macOS/Linux/WSL2/Git-Bash; PowerShell / Windows CMD variants are shown where they differ.

## 1. Prerequisites
| Tool | Version | Check | Install |
|---|---|---|---|
| Git | any recent | `git --version` | https://git-scm.com |
| Node.js | **22 LTS** (≥ 20.11 works) | `node -v` | https://nodejs.org or `nvm install 22` |
| npm | ≥ 10 (ships with Node) | `npm -v` | — |
| Docker | Docker Desktop or Engine with **Compose v2** | `docker --version` and `docker compose version` | https://docs.docker.com/get-docker |
| Free ports | **5173** (client), **4000** (API), **5432** (Postgres), 5555 (Prisma Studio, optional) | macOS/Linux: `lsof -i :5432` · PowerShell: `netstat -ano \| findstr 5432` | Stop whatever uses them, or change ports in `docker-compose.yml` and `.env` files |

On Windows use **WSL2**, **Git Bash**, or standard **PowerShell/CMD** (with `npm.cmd`). Make sure Docker Desktop is *running* before starting database containers.

---

# PART A — Create the project from scratch

## A1. Create the workspace
Initialize root workspaces configuration (`package.json`, `.gitignore`, `eslint.config.js`, etc.) orchestrating `client` and `server`.

## A2. Create the server package
Set up Express, Socket.io, Prisma, Zod, bcryptjs, jsonwebtoken, and Vitest. Place domain models and matching engine strategies in `server/src/`.

## A3. Create the client package
Create the Vite React app with Tailwind CSS, Lucide icons, TanStack Query, Zustand, Axios, and Socket.io-client.

## A4. Add infrastructure files
Setup `docker-compose.yml`, `scripts/init-db.sql`, CI workflows, and documentation.

---

# PART B — Run the project

## 2. Environment variables
Copy `.env.example` templates to both packages:
```bash
cp server/.env.example server/.env
cp client/.env.example client/.env
```
(On Windows CMD: `copy server\.env.example server\.env` and `copy client\.env.example client\.env`)

Expected `server/.env`:
```dotenv
NODE_ENV=development
PORT=4000
DATABASE_URL=postgresql://projectmate:projectmate@localhost:5432/projectmate?schema=public
TEST_DATABASE_URL=postgresql://projectmate:projectmate@localhost:5432/projectmate_test?schema=public
JWT_ACCESS_SECRET=your-random-32-char-access-secret-string-here
JWT_REFRESH_SECRET=your-random-32-char-refresh-secret-string-here
ACCESS_TTL=15m
REFRESH_TTL_DAYS=7
CLIENT_ORIGIN=http://localhost:5173
LOG_LEVEL=debug
```

Expected `client/.env`:
```dotenv
VITE_API_URL=http://localhost:4000/api/v1
VITE_SOCKET_URL=http://localhost:4000
```

## 3. Install dependencies
```bash
npm install
```

## 4. Start PostgreSQL (Docker)
```bash
npm run db:up                    # = docker compose up -d postgres
docker compose ps                # STATUS should become "healthy"
```

## 5. Initialise the database (schema + seed data)
```bash
npm run db:generate              # generates Prisma Client
npm run db:migrate -- --name init   # creates tables
npm run db:seed                  # loads taxonomy (~120 skills, ~40 interests) and demo users
```

## 6. Run the development servers
```bash
npm run dev
```
Both processes start concurrently:
* API + WebSocket: http://localhost:4000 (Health check: `http://localhost:4000/health`)
* Web app: http://localhost:5173

## 7. Demo Accounts
Password for all demo accounts: `Password123!`
* **Project Leader:** `ana.leader@example.com` (Owns "AI Healthcare App")
* **UI/UX Designer:** `dev.designer@example.com` (Figma, UX Research)
* **ML Engineer:** `mira.ml@example.com` (Machine Learning, Python)

## 8. Run the tests
```bash
npm run test:unit -w server      # Pure unit test suite (27/27 matching tests passing)
npm run test -w client           # Frontend component and hook tests
```
