# InnovAIte — Hero Academy

[![CI](https://github.com/abdulahi-banji/InnovAIte/actions/workflows/ci.yml/badge.svg)](https://github.com/abdulahi-banji/InnovAIte/actions/workflows/ci.yml)

**Second-place hackathon project** built by a four-person team.

Hero Academy is a full-stack, game-based learning prototype that helps K–12 students protect productive struggle in an AI-rich world. Students think, attempt, reflect, and apply what they learn while growing a virtual Brain City. AI is framed as a coach—not the authority that supplies answers.

![Hero Academy Boss Battle](demo/brain-builder-backup.png)

## Why it exists

Instant answers can turn learning into passive completion. Hero Academy is designed around a different pattern: learners form a strategy before receiving help, commit to an answer, receive process-only guidance, explain their reasoning, and then demonstrate transfer without hints.

The prototype makes those learning behaviors visible and rewarding without treating clicks or screen time as evidence of understanding.

## Product highlights

- **Brain Builder quests:** train memory, logic, reading, creativity, and curiosity through a think → attempt → guidance → reflect → grow loop.
- **Glitch Boss battles:** apply skills independently across three difficulty tiers with timers, combos, penalties, and XP rewards.
- **Material Studio:** upload TXT, Markdown, or PDF notes and turn them into source-grounded study cards and assessments.
- **Reviewed content:** answer correctness stays outside generative AI in a server-side bank of 120 questions across five skills and three learner bands.
- **Adaptive progress:** receive recommendations from district levels and track streaks, effort evidence, Mindprint skills, and best Boss time.
- **Local-first resilience:** cache progress in the browser and synchronize it to the prototype API after a short debounce.
- **Learner-controlled export:** export aggregate progress without answer selections or written reflections.

## Demo

The fastest way to understand the project is to watch the [25-second walkthrough](demo/brain-builder-demo.webm) or follow this path in the live app:

1. Open **Academy → Brain City**.
2. Select **Logic District → Train here**.
3. Confirm that you have a strategy and submit an attempt.
4. Use the process-only clue, retry, and explain your strategy.
5. Return to the Academy and start a **Training Run** Boss Battle.

See the [demo runbook](docs/DEMO.md) for the complete presentation flow.

## Architecture

```text
React + TypeScript client
├── Brain City and district quest state machine
├── Timed Boss Battle game loop
├── Material Studio learning flow
└── localStorage progression cache
              │ JSON / multipart HTTP
              ▼
Express + TypeScript API
├── Zod request validation
├── Reviewed question delivery and answer checks
├── TXT, Markdown, and PDF extraction
└── Serialized prototype persistence
```

The browser owns interaction state and offline cache. The API owns validated profiles, reviewed answer checks, document extraction, and grounded study sets. Raw uploads remain in memory during extraction and are not written to disk.

Read the [architecture guide](docs/ARCHITECTURE.md) and [API contract](docs/API.md) for implementation details.

## Technology

- React 19, TypeScript, and Vite
- Node.js and Express 5
- Zod request validation
- Multer memory uploads and `pdf-parse`
- Vitest, ESLint, and TypeScript project builds
- Vercel Functions deployment adapter
- Plain CSS with responsive design tokens and reduced-motion support

## Local setup

### Requirements

- Node.js 20.19+ or 22.12+
- npm

Using `nvm`:

```bash
nvm use
npm ci
npm run dev
```

The development command starts both services:

- Web app: `http://localhost:5173`
- API: `http://localhost:8787`
- Health check: `http://localhost:8787/api/health`

No environment variables or external AI credentials are required for the prototype.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite client and Express API |
| `npm run check` | Run lint, tests, server type-check, and production build |
| `npm run test` | Run automated game, question-bank, and material tests |
| `npm run lint` | Run TypeScript and React static analysis |
| `npm run build` | Type-check and build the production client |
| `npm run build:server` | Type-check and compile the API |
| `npm run start` | Run the built-mode Express server |
| `npm run record:demo` | Regenerate the demo recording and backup screenshot |

## Project structure

```text
api/                 Vercel Functions adapters
demo/                Recorded walkthrough and backup screenshot
docs/                Product, architecture, API, AI, and demo guides
public/               Original local artwork and interface assets
scripts/              Repeatable demo-recording automation
server/               Express API, question bank, materials, and storage
src/                  React application, styles, API client, and game rules
```

## Quality and responsible AI

Every pull request is expected to pass `npm run check`. GitHub Actions runs the same command automatically. Product changes are also reviewed for keyboard access, responsive behavior, learner data collection, age-appropriate language, and whether deterministic reviewed content still owns correctness.

See the [responsible AI standard](docs/RESPONSIBLE_AI.md), [security policy](SECURITY.md), and [contribution guide](CONTRIBUTING.md).

## Prototype limitations

Hero Academy is a functional hackathon prototype, **not an approved production student-data system**. It does not yet include authentication, educator or guardian roles, managed database persistence, production AI coaching, rate limiting, observability, browser accessibility automation, or completed COPPA/FERPA review.

The JSON store is suitable only for local, single-process development. Vercel Functions use ephemeral demo persistence, while the browser cache keeps the demonstration usable. Do not enter real student information.

## Roadmap

- Add authenticated learner, educator, and guardian roles.
- Move persistence to a managed database with tenant isolation and deletion controls.
- Add educator-reviewed, constrained AI coaching with evaluation and rollback paths.
- Add end-to-end accessibility and browser tests.
- Add production security, observability, content operations, and privacy controls.

## Documentation

- [Product specification](docs/PRODUCT.md)
- [Architecture](docs/ARCHITECTURE.md)
- [API contract](docs/API.md)
- [Responsible AI standard](docs/RESPONSIBLE_AI.md)
- [Prototype security model](docs/SECURITY_MODEL.md)
- [Plain-language code logic](logic.md)
- [Demo runbook](docs/DEMO.md)
- [Hackathon presentation](PRESENTATION.md)
- [Visual asset provenance](docs/ASSETS.md)

## Contributing and license

Contributions should begin with the [contribution guide](CONTRIBUTING.md). Security concerns must follow the private process in [SECURITY.md](SECURITY.md).

No license has been granted. All rights are reserved by the project owner.
