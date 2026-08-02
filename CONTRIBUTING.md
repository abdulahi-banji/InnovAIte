# Contributing to Hero Academy

Thank you for helping improve Hero Academy. Contributions should strengthen learning, learner agency, accessibility, safety, or maintainability—not engagement for its own sake.

By participating, you agree to follow the [Code of Conduct](CODE_OF_CONDUCT.md). Never include credentials, real student information, private learning responses, or unlicensed assets in an issue, pull request, test fixture, or commit.

## Before you begin

- Use a bug report or feature request to describe the problem before starting a large change.
- Keep security vulnerabilities private and follow [SECURITY.md](SECURITY.md).
- Check the [product specification](docs/PRODUCT.md), [architecture](docs/ARCHITECTURE.md), and [responsible AI standard](docs/RESPONSIBLE_AI.md) before changing a learning flow.
- Keep the prototype boundary honest. Do not describe local JSON storage, demo IDs, or deterministic coaching copy as production-ready AI infrastructure.

## Local setup

```bash
git clone https://github.com/abdulahi-banji/InnovAIte.git
cd InnovAIte
nvm use
npm ci
npm run dev
```

Node.js 20.19+ or 22.12+ is required. No environment variables are needed for local development.

## Development workflow

1. Create a focused branch from an up-to-date `main` branch.
2. Make the smallest coherent change that solves the stated problem.
3. Add or update tests when behavior changes.
4. Update user-facing, API, architecture, or safety documentation when relevant.
5. Run `npm run check` before committing.
6. Open a pull request using the repository template.

Suggested branch names include `feat/adaptive-hints`, `fix/boss-timer`, and `docs/api-examples`.

## Repository map

| Path | Responsibility |
| --- | --- |
| `src/` | React interface, client API calls, game state, and browser tests |
| `server/` | Express routes, validation, reviewed questions, materials, and persistence |
| `api/` | Vercel deployment adapters |
| `public/` | Local artwork and static interface assets |
| `docs/` | Product, architecture, API, responsible-AI, and demo documentation |
| `scripts/` | Repeatable project automation |

## Quality checks

Run the complete local gate:

```bash
npm run check
```

It runs ESLint, all Vitest suites, the server TypeScript build, and the production client build. To run a single test file while developing:

```bash
npx vitest run src/gameLogic.test.ts
```

Tests should be deterministic, describe observable behavior, and avoid real learner data or network dependencies.

| Change | Minimum validation |
| --- | --- |
| Game rules, XP, timers, or progression | Unit tests for normal and boundary cases |
| API route or request shape | Validation, success, and failure-path tests; update `docs/API.md` |
| Question bank or answer key | Content count/integrity tests and human answer review |
| Material processing | TXT/Markdown/PDF behavior, size/type errors, and source grounding |
| Visual interaction | Desktop, mobile, keyboard, focus, zoom, and reduced motion checks |
| Learner data | Privacy review and updates to architecture and security documentation |

## Coding conventions

- Follow the existing TypeScript, React, and ESLint configuration.
- Prefer explicit state transitions and small pure functions for game rules.
- Validate untrusted API input with Zod and keep client validation as a usability aid only.
- Keep correctness in reviewed content or deterministic code, never in model output.
- Return safe, generic server errors; do not expose paths, stack traces, or uploaded content.
- Preserve the local-first client experience when API synchronization fails.
- Reuse design tokens and established components before adding one-off styles.
- Avoid adding a dependency when a small, well-tested implementation is sufficient.

## Learning content changes

Every reviewed question must have one unambiguous answer, age-appropriate wording, a useful process hint, the correct district and learner band, and no answer leakage in its public API shape. A second human should review answer-key changes when possible.

Generated or transformed study material must retain supporting source evidence. It must be presented as practice support rather than an authoritative interpretation of the source.

## Accessibility requirements

- All controls must be keyboard operable with visible focus.
- Semantic HTML and accessible names must remain meaningful without visual context.
- Text and controls must maintain readable contrast and work at 200% zoom.
- Meaning must not depend only on color, animation, or sound.
- Nonessential motion must respect `prefers-reduced-motion`.
- Feedback must remain encouraging, specific, and age appropriate.

## Responsible AI and privacy requirements

Explain in the pull request if a change affects coaching, correctness, assessment, learner profiling, uploads, exports, analytics, or retention. Include the human decision that remains in control, likely failure modes, data added or removed, and a safe fallback.

The current application is not approved for real student data. Do not weaken file limits, MIME checks, export minimization, or the boundary between AI coaching and deterministic correctness without explicit review.

## Commits and pull requests

Use Conventional Commits:

- `feat:` user-facing capability
- `fix:` defect correction
- `docs:` documentation only
- `refactor:` internal change without behavior change
- `test:` test coverage
- `chore:` tooling or maintenance

Keep each commit buildable and focused. Pull requests should explain the learner or engineering problem, summarize the solution, identify risks, list validation performed, link related issues, and include screenshots or a recording for visual changes.

## Definition of done

- The change solves the documented problem without unrelated scope.
- `npm run check` passes.
- Tests cover changed behavior and meaningful edge cases.
- Keyboard, focus, responsive layout, zoom, and reduced motion are preserved.
- Correctness remains deterministic and server validated.
- Learner-facing language is encouraging and age appropriate.
- New data collection or AI behavior is documented and reviewed.
- Documentation and demo instructions match the implemented behavior.
- No secrets, private learner data, generated stores, or unlicensed assets are committed.
