---
---

# Module 08 Code Asset Index

| Asset | Purpose and meeting use | Start | End and stop boundary | Audience | Key files | Deployment | Accessibility, failure points, and reset | Necessity |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `shared-demo/.../07-saved-services-reference` | Meeting 1 start and approved handoff | Completed Module 07 filter and saved-services cycle | Add no request code inside this historical state | Instructor-only calibration; students use their own equivalent repository | `index.html`, `styles.css`, `main.js` | Already deployment-ready | Verify filter, storage, static task, and service IDs first; restore from ZIP | Required inherited state |
| `shared-demo/.../08-resilient-data-reference` | Meetings 1-2 completed milestone demonstration and reference | Exact checkpoint 07 | Complete loading, update, no-update, malformed-data, HTTP-failure, and network-failure behavior; stop before PWA | Instructor-only | HTML, CSS, JS, `data/availability.json`, README and logs | Local HTTP plus required GitHub Pages release check | One live summary, associated card text, no focus movement, static task retained; restore code/data and clear optional saved state | Required |
| `broken/request-path-and-loading-failure` | Meeting 2 controlled diagnosis | Near-complete checkpoint 08 | Repair wrong path and stale loading transition; stop after success and failure retest | Instructor-only | Same files as reference; two linked JS defects | Local and live URL comparison | Wrong request URL produces 404 and catch leaves visible loading; restore `main.js` | Required |
| `instructor-resources/supplied-data/availability.json` | Meeting 1 student data resource | Approved Module 07 repository | Neutral local resource copied to `data/availability.json` | Student-facing | JSON plus operational README | Local and Pages | String, `null`, and omitted-service no-update cases; restore supplied file | Required |
| `REQUEST-CYCLE-REFERENCE.md` | Meeting 1 bounded syntax and state support | Existing static task | One request cycle students can explain | Student-facing | Markdown | N/A | Reinforces response check, ID match, static baseline, no extra abstraction | Required |
| `CONSOLE-AND-NETWORK-EVIDENCE.md` | Meeting 2 diagnosis and deployment evidence | Visible loading, success, or failure state | Specific request, response, and smallest repair recorded | Student-facing | Markdown | Live repeat required | Observe interface before tools; raw errors remain developer evidence | Required |
| `PARTNER-RESILIENCE-REVIEW.md` | Meeting 2 partner review | Deployed milestone | One verified strength, one specific issue, one retest | Student-facing | Markdown | GitHub Pages required | Tests core task, update, no update, failure, keyboard, filter, and saved state | Required |
| `MILESTONE-SUBMISSION-EVIDENCE.md` | Meeting 2 submission preparation | Final local and live states | Approved milestone evidence confirmed | Student-facing | Markdown | GitHub Pages required | Final revision, request path, failure evidence, accessibility, project log, conditional AI statement | Required |

## Rejected Assets

No new general starter, second diagnostic, external endpoint, API-key guide, CORS guide, request library, retry example, polling example, caching layer, client-rendered card collection, service worker, manifest, or Module 09 scaffold is necessary.
