# Prototype Security Model

## Purpose and scope

This document records the security assumptions of the Hero Academy hackathon prototype. It covers the React client, Express API, reviewed question bank, material upload flow, local browser cache, JSON development store, and Vercel demo adapter.

It is a design aid, not a certification or claim of regulatory compliance.

## Assets to protect

- Learner progress, activity dates, skill levels, and reward unlocks
- Uploaded educational material and extracted excerpts
- Reviewed questions, answer keys, and source-grounding evidence
- Application availability and scoring integrity
- Repository, deployment, and dependency integrity
- Learner trust, safety, and freedom from misleading feedback

## Trust boundaries

```text
Untrusted browser input
├── Profile and answer JSON ───────────────┐
└── TXT / Markdown / PDF upload ───────────┤
                                           ▼
                                  Express validation boundary
                                  ├── Zod payload validation
                                  ├── Body and upload limits
                                  ├── MIME allowlist
                                  └── Server-side answer checks
                                           │
                          ┌────────────────┴────────────────┐
                          ▼                                 ▼
                Local JSON development store        In-memory PDF parser

Browser localStorage is a separate, user-controlled cache and must not be
treated as authoritative or confidential storage.
```

Everything received from the browser is untrusted. MIME values, filenames, route parameters, local cache values, answers, and profile totals may be modified by a user. The current profile route validates shape and ranges but does not authenticate identity or prove that submitted progress was earned.

## Major threat scenarios

| Threat | Current prototype control | Required production control |
| --- | --- | --- |
| Unauthorized profile access | No meaningful control; demo identity only | Authentication, object authorization, tenant isolation, access logging |
| Forged XP or progress | Numeric/schema limits | Server-owned progression events and transactional rules |
| Answer-key disclosure | Public question responses omit correct indexes | Authorization for content operations, versioning, monitoring |
| Oversized or unsupported upload | One-file limit, 5 MB cap, MIME allowlist | Signature inspection, malware scan, parser sandbox, quotas |
| Malicious PDF parser input | In-memory processing and size cap | Isolated worker, patched parser, CPU/time limits, scanning |
| Sensitive source retention | Raw file not intentionally persisted | Data classification, explicit consent, encryption, retention/deletion jobs |
| Cross-site response misuse | Same-origin resource policy and baseline headers | Explicit origin policy, deployment CSP, CSRF review where cookies are used |
| JSON store corruption | Serialized writes in one process | Managed database, transactions, backups, integrity monitoring |
| Service abuse or denial of service | Request-size limits | Rate limiting, authentication quotas, WAF, monitoring, autoscaling |
| Dependency or workflow compromise | Lockfile, CI, Dependabot | Pin/review actions, provenance checks, SAST, secret scanning, protected branches |
| Misleading learning feedback | Reviewed deterministic correctness | Content governance, evaluation, educator escalation, rollback |

## Data lifecycle

### Profiles

The browser caches aggregate progress in `localStorage` and sends a validated profile to the API. Local development persists it to `server/data/store.json`; serverless demos may retain it only in memory. There is no authenticated owner, production retention policy, or verified deletion workflow.

### Uploaded materials

Multer holds the raw file in process memory. TXT and Markdown are decoded directly; PDFs are passed to `pdf-parse`. The parser is destroyed after extraction. The raw file is not intentionally written to disk, but extracted sentences, cards, questions, and source evidence may be persisted as a study set.

### Progress exports

Exports are learner initiated and omit answer selections and reflection text. Exported files leave the application's control and become the learner's responsibility.

## Security invariants

Changes should preserve these properties:

1. Correct answers are never included in public question-list responses.
2. All untrusted structured input is runtime validated at the API boundary.
3. Upload count, size, and accepted types remain explicitly limited.
4. Raw upload bytes are not intentionally persisted.
5. Client state is not treated as proof of identity or earned progress.
6. Unexpected server errors return a generic response rather than internals.
7. Real student data remains prohibited until production controls and legal review exist.

## Review triggers

Update this model whenever a change introduces authentication, cookies, external AI calls, a managed database, analytics, new uploads, cross-origin access, educator/guardian views, third-party integrations, or additional learner data. Such changes require an explicit privacy and authorization review, not only a code review.
