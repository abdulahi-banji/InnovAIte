# API Contract

## Overview

Local base URL: `http://localhost:8787`

All endpoints are under `/api`. JSON request bodies use `Content-Type: application/json`; file uploads use `multipart/form-data`. Zod validates structured input. The API currently has no authentication: the `demo` profile ID is a prototype identifier, not proof of identity or authorization.

Do not use these routes with real student data.

## Common behavior

| Status | Meaning |
| --- | --- |
| `200` | Request completed successfully |
| `201` | Study set created successfully |
| `400` | Malformed JSON, invalid payload, answer index, file type, or file size |
| `404` | Unknown district, question, or study set |
| `422` | Uploaded text does not contain enough readable material |
| `500` | Unexpected server failure with a generic public message |

Validation failures use this shape:

```json
{
  "error": "Invalid request.",
  "details": []
}
```

Unexpected failures return `{ "error": "Something went wrong." }` without a stack trace. Responses set baseline browser security headers, including `X-Content-Type-Options: nosniff` and `X-Frame-Options: DENY`.

## Health

### `GET /api/health`

Checks API availability and contract version.

```json
{
  "ok": true,
  "service": "brain-builder-api",
  "version": 1
}
```

## Profiles

Profile writes replace the complete profile; they are not patches. The API validates ranges but does not verify that progress was earned.

### `GET /api/profile/:id`

Returns the stored profile or `null` when no profile exists.

### `PUT /api/profile/:id`

Example request:

```json
{
  "xp": 120,
  "learnerBand": "middle",
  "city": {
    "memory": 1,
    "logic": 2,
    "reading": 1,
    "creativity": 1,
    "curiosity": 1
  },
  "stats": {
    "questsCompleted": 3,
    "firstTryWins": 1,
    "reflectionsWritten": 3,
    "bossWins": 0,
    "bestBossTime": 0,
    "activityDates": ["2026-08-02"]
  },
  "comics": {
    "gearbound": 0,
    "skyLibrary": 0,
    "starScouts": 0
  }
}
```

Constraints:

- `xp`: integer from 0 through 1,000,000
- District levels: integer from 1 through 5
- Counts and times: nonnegative integers
- `activityDates`: at most 60 ISO dates (`YYYY-MM-DD`)
- `learnerBand`: `middle`, `high`, or `proficient`
- Reward unlocks: `gearbound` 0–271, `skyLibrary` 0–1,188, and `starScouts` 0–12

The response echoes the validated profile and adds `id` and `updatedAt`.

## Reviewed district questions

District values are `memory`, `logic`, `reading`, `creativity`, and `curiosity`.

### `GET /api/questions/district/:district?band=:band`

Returns eight questions for the selected district and learner band. An omitted or invalid band falls back to `middle`.

```json
[
  {
    "id": "middle-logic-1",
    "band": "middle",
    "prompt": "A workshop packs 3 kits with 2 gears in each. How many gears are packed?",
    "answers": ["6", "5", "4", "9"],
    "think": "Model the situation as equal groups."
  }
]
```

The reviewed answer index is deliberately omitted.

### `POST /api/questions/district/:district/check`

```json
{
  "questionId": "middle-logic-1",
  "answer": 0
}
```

`answer` is a zero-based integer from 0 through 3. The question must belong to the district in the URL.

Correct response:

```json
{
  "correct": true,
  "guidance": null
}
```

Incorrect responses set `correct` to `false` and return the reviewed process hint in `guidance`, never the final answer.

## Materials

### `POST /api/materials`

Creates a grounded study set from one uploaded file. Use the multipart field name `material`.

```bash
curl -X POST http://localhost:8787/api/materials \
  -F "material=@notes.pdf"
```

Accepted MIME types:

- `text/plain`
- `text/markdown`
- `application/pdf`

The maximum file size is 5 MB. Raw bytes stay in process memory during extraction and are not intentionally persisted. Input is normalized to at most 60,000 characters. The material must contain at least two complete, readable sentences.

The `201` response includes an ID, title, source type, creation time, up to six source-grounded cards, and up to five assessment questions. Question responses include prompt, choices, and IDs but omit correct indexes and source evidence until answer checking.

### `GET /api/materials`

Returns all safe persisted study sets. Local development reads from the serialized JSON store; serverless demo persistence may be ephemeral.

### `POST /api/materials/:id/check`

```json
{
  "questionId": "material-0",
  "answer": 2
}
```

Returns correctness and the exact supporting source sentence:

```json
{
  "correct": true,
  "source": "Photosynthesis converts light energy into chemical energy stored inside glucose molecules."
}
```

## Versioning and production requirements

The health response currently reports contract version `1`. Routes are not yet namespaced by version, so incompatible changes must update this document, client types, integration tests, and the reported version together.

Production deployment requires authenticated IDs, object-level authorization, rate limits, managed persistence, audit logging, origin and CSRF review, parser isolation, malware scanning, and data retention/deletion controls. See the [security model](SECURITY_MODEL.md).
