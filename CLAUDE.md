# CLAUDE.md

## Context
Ia-nhe'eng Tupi is a language-learning platform for Tupi, built together with Indigenous peoples. It has two areas:
- **External area (presentation):** public site that presents the project, its collaborators, the origin of the name and a few first Tupi terms.
- **Internal area (learning):** teaching is split into modules, each with one main theme (e.g. the "saudações" module teaches greetings) and activities for the learner to practice.

## Open decisions
Not defined yet. **Ask before assuming any of these**, and update this file once they are decided:
- **Language variant** (Tupi Antigo or Nheengatu) and the reference spelling.
- **User roles** in the internal area and what each one may do.

## Stack
React + TypeScript + Tailwind CSS (frontends) · Node.js + Fastify + TypeScript + Zod (backend) · PostgreSQL + Prisma (running in Docker)

## Structure
Three separate Git repositories (GitHub organization `Ia-nhe-eng-Tupi`), cloned side by side in the same parent folder:
- `presentation-frontend/` — External area: public presentation site. Port: 4000
- `frontend/` — Internal area: learning platform with modules and activities. Port: 5173
- `backend/` — API responsible for business rules and data handling. Port: 3333

The parent folder is not a repository itself: run git and npm commands inside the repository you are changing. A change that spans repositories needs one branch and one PR in each.

This file is the same in the three repositories (and in the parent folder), except for the "Visual identity" section, which exists only in `presentation-frontend`. When changing anything else, apply the same change to every copy.

Each repository has a `/docs` directory describing its structure, routes, components and schema. Read it before working in that repository.

**The repositories start with only this file.** The commands and docs below are the standard to follow when setting each one up. If something does not exist yet, say so instead of assuming it does, and remove this note once all three are set up.

## Tupi content — IMPORTANT
- **Never invent Tupi words, translations, spellings, pronunciations, etymologies or example sentences.** Use only content provided or validated by the project's collaborators.
- Where content is missing, leave a visible marker (`[PENDENTE: termo em Tupi para "água"]`) and list the markers in your final answer. Never publish or seed a marker as real content.
- Do not "fix" the spelling of existing Tupi content; point out the doubt and ask.
- The same applies to cultural content: do not make up facts about peoples, stories or traditions, and do not add graphic patterns (grafismos), photos, audio or names of people without confirmation that their use was authorized.
- Tupi characters must survive the whole path (database, API, UI): use UTF-8, never strip accents, tildes or apostrophes from stored content, and check that the chosen font renders them.

## Visual identity (`presentation-frontend` only)
Use this palette, defined as Tailwind theme tokens:

| Color | Use for |
|---|---|
| `#f1e4d4` | backgrounds |
| `#a06c3a` | main text and headings |
| `#6c0300` | details and elements |

Ask before adding colors outside this palette.

## Commands
- Install: `npm install` (inside each repository)
- Start database: `docker compose up -d` (`backend`)
- Stop database: `docker compose down` (`backend`)
- Dev: `npm run dev`
- Tests: `npm test`
- Migrations: `npx prisma migrate dev` only when prompted (`backend`) · Generate client: `npx prisma generate` · Studio: `npx prisma studio`

## Database — Postgres via Docker
- **Postgres always runs through Docker** (`docker-compose.yml`). Never install, configure or depend on a local Postgres installation.
- The backend connects via `DATABASE_URL` from `.env`; keep only the variable name in `.env.example`.
- Data is persisted in a named Docker volume. **Never run `docker compose down -v` or delete the volume without asking** — it erases all data.
- If the backend can't reach the database, first check that the container is running (`docker compose ps`).
- **Never run `prisma migrate reset`, `prisma db push --force-reset` or edit existing migrations without asking** — they erase or rewrite data/history.

## Language — IMPORTANT
**All code must be written in Portuguese (pt-BR):**
- Variable, function, class, component, type and file names (e.g. `listarModulos`, `CartaoPalavraComponente`, `interface/Atividades.ts`)
- Comments, UI text, error messages and API response messages
- Commit messages (only the type prefix stays in English, e.g. `feat:`)

Only language keywords, library APIs and established technical terms (e.g. `props`, `hook`, `middleware`) stay in English. This file and the repository names are in English; the code is not. Tupi appears only as content, never in identifiers.

## Code conventions
- Strict TypeScript (`strict: true`). **No `any`** — use `unknown` with type narrowing when the type is truly unknown.
- Components should stay under ~300 lines; split into smaller components or extract hooks when they grow.
- Prefer reusable components and shared types over duplication.
- Small, single-purpose functions; early returns over deep nesting.
- Style with Tailwind utilities; keep colors, fonts and spacing as theme tokens instead of arbitrary values repeated across components.
- Validate all input on the backend, even if the frontend already validates it.

## Workflow rules
1. **Before working in any repository, read all the markdown files in its `/docs` directory.** They describe the structure, routes and required components. Do not start coding, creating or changing anything before reading them.
2. **Keep the docs in `/docs` in sync, in the same commit as the change:**
   - New/moved/removed file or directory → update `docs/STRUCTURE.md` with a short description.
   - New/changed component (frontends) → update `docs/COMPONENTS.md` with what it is for (and main props).
   - New/changed/removed route → update `docs/ROUTES.md`.
   - Database schema/model change (`backend`) → update `docs/SCHEMA.md`.
   - New/changed API call (frontends) → update `docs/API_CALLS.md`.
3. **Commit after each small, completed task** — one logical change per commit.
4. **Never push to `main`, `stage` or `dev`.** Work on a branch (`feat/...`, `fix/...`) and open a PR.
5. Ask before: adding dependencies, changing the database schema/models, changing `docker-compose.yml`, or changing authentication logic.
6. Always develop responsive front-ends (mobile-first, using Tailwind breakpoints).
7. Always run the tests after a new implementation in `backend`.
8. **Before considering any task done, always run type check, build, tests and ESLint** in every repository the task changed:

   | Step | Command (all repositories) |
   |---|---|
   | Type check | `npx tsc --noEmit` (`npx tsc -b` if the `tsconfig.json` uses project references) |
   | Build | `npm run build` |
   | Tests | `npm test` |
   | ESLint | `npm run lint` |

   Type check, build and tests must finish with no errors. ESLint must report no new errors or warnings; if it fails on problems that existed before the task, say so and give the count. If a step is not configured yet, say it was skipped. Never report a step as passing without having run it.

## Security
- Never commit or expose secrets (API keys, DB URIs, JWT secrets, passwords). Use `.env` (gitignored) and keep `.env.example` updated with variable names only.
- Every content-changing backend route (create/update/delete) must require authentication and a permission check by role on the backend, not just by hiding UI in the frontends. Exceptions that must be public (e.g. sign-up) need the user's approval.
- Learners may only read/change their own data, such as profile and progress (check ownership on every route that takes an id).
- Hash passwords (e.g. bcrypt); never log credentials or tokens.

## Commits — Conventional Commits, message in Portuguese
Format: `type(scope): descrição curta no imperativo`

| Type | Use for |
|---|---|
| `feat` | new feature |
| `fix` | bug fix |
| `docs` | documentation only (incl. `docs/STRUCTURE.md` / `docs/COMPONENTS.md`-only changes) |
| `style` | formatting, no logic change |
| `refactor` | restructuring without behavior change |
| `perf` | performance improvement |
| `test` | add/fix tests |
| `build` | build config, dependencies, Docker setup |
| `ci` | CI/CD pipelines |
| `chore` | maintenance not touching production code or tests |
| `revert` | revert a previous commit |

Examples: `feat(modulos): adiciona listagem de atividades` · `fix(autenticacao): corrige expiração do token`

## Definition of done
- No `any`, no secrets, no leftover `console.log`.
- No Tupi content that was not provided or validated by collaborators; pending markers listed.
- Type check, build, tests and ESLint run and checked (workflow rule 8).
- `docs/STRUCTURE.md` / `docs/COMPONENTS.md` / `docs/ROUTES.md` / `docs/SCHEMA.md` / `docs/API_CALLS.md` updated where relevant.
- Committed with a proper Conventional Commit message.
- **When the task description has a "Critérios de aceite" section, every criterion must be met and verified (run the tests/commands it mentions) before the task is considered done.** If a criterion can't be met, say so explicitly instead of marking the task as done.

## Pull requests
- The PR title must be the task number followed by the task name, exactly as on the issue: `#<number> <task name>` (e.g. `#12 Módulo de saudações: lista de atividades`). No Conventional Commit prefix in the PR title.
- If the task has acceptance criteria, the PR description must include a `## Critérios de aceite` section with the **same criteria, in the same checklist format as the task, all marked as done** (`- [x]`). Only mark `[x]` what was actually verified; leave `[ ]` (and explain why) for anything not met.
