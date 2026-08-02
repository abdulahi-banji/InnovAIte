# Security Policy

## Supported version

Hero Academy is a hackathon prototype under active development. Only the latest commit on `main` receives security fixes. Tagged releases and older commits are not supported.

## Report a vulnerability privately

Do **not** open a public issue for a vulnerability, exposed secret, or student-data concern. Use [GitHub's private vulnerability reporting](https://github.com/abdulahi-banji/InnovAIte/security/advisories/new). If that form is unavailable, contact the repository owner privately through the method listed on their GitHub profile.

Include, when available:

- The affected route, component, commit, or deployment URL
- Clear reproduction steps or a minimal proof of concept
- Expected impact and who could be affected
- Whether data, credentials, or learner safety may be involved
- Suggested remediation or temporary mitigation

Do not access data that is not yours, perform denial-of-service testing, upload malicious files to shared deployments, or publish details before a fix can be evaluated. Use synthetic data only.

The maintainer will acknowledge the report when practical, validate the issue, coordinate a remediation and disclosure plan based on severity, and credit good-faith reporters if they want attribution. No fixed response deadline is promised for this volunteer prototype.

## Current security controls

- Zod validates API request payloads and learner-band values.
- Express JSON bodies are limited to 100 KB.
- Material uploads use memory storage, accept one allowlisted TXT, Markdown, or PDF file, and are limited to 5 MB.
- Raw uploaded files are not intentionally persisted after extraction.
- Reviewed answer indexes remain server-side.
- Exported progress excludes answer selections and written reflections.
- API responses disable framework identification and set baseline content-type, framing, referrer, resource, and browser-permission headers.
- Serialized writes prevent overlapping file updates within one local process.
- Automated lint, test, and build checks run for pull requests.
- Dependabot monitors npm packages and GitHub Actions.

These controls reduce prototype risk; they do not make the application production-ready.

## Student-data warning

Do not use Hero Academy with real student information. The prototype uses a public demo identity, browser `localStorage`, and local JSON or ephemeral in-memory persistence. It does not provide authentication, authorization, tenant isolation, consent records, verified deletion, encryption key management, or production audit logs.

Raw uploads remain in memory while being parsed, but extracted excerpts and generated study sets may be stored. Do not upload confidential, copyrighted, personally identifiable, or regulated material.

## Known production gaps

Before any classroom or public student-data deployment, the project requires:

- Authenticated learner, guardian, educator, and administrator roles
- Object-level authorization and tenant isolation on every data route
- Managed encrypted storage, secrets management, backups, and tested recovery
- Rate limiting, abuse controls, secure logging, monitoring, and alerting
- Malware scanning, parser isolation, content sanitization, and stronger file verification
- Data inventory, consent, retention, access, export, and deletion workflows
- Dependency review, SAST, production configuration review, and penetration testing
- Incident-response ownership and breach-notification procedures
- COPPA, FERPA, and applicable privacy/legal review
- Age-appropriate safety, accessibility, and responsible-AI release evaluation

See the [security model](docs/SECURITY_MODEL.md) for trust boundaries, major threats, and required mitigations.

## Dependency and release checks

Before merging or deploying, run:

```bash
npm ci
npm audit
npm run check
```

Review lockfile and workflow changes directly. Never commit `.env` files, tokens, production stores, student information, or private uploaded content. Treat automated audit findings as inputs for investigation rather than proof that a release is safe.
