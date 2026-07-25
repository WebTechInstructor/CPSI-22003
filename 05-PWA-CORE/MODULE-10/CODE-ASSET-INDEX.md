---
---

# Module 10 Code Asset Index

| ID | Asset | Audience | Use point | Start state | End state | Deployment | Necessity |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PWA-D10-01 | `shared-demo/.../10-installable-reference` | Instructor-only reference | Meeting 1 live demonstration and Meeting 2 deployed inspection | Exact approved Module 09 vertical slice | Valid linked manifest, deliberate metadata, two required icons, unchanged task | Required for full inspection | Required |
| PWA-B10-01 | `broken/manifest-path-and-json-failure` | Instructor-only diagnostic | Meeting 2, 0-12 | Small page with malformed manifest JSON and repository-root icon path | Students identify parse evidence, then repair the icon path | Local HTTP; Pages path discussion | Required |
| PWA-R10-01 | `MANIFEST-FIELD-AND-PATH-REFERENCE.md` | Shared prompt | Meeting 1 live demo and workshop | Unconfigured manifest | Project-fit required fields and relative paths | Local and live | Required |
| PWA-R10-02 | `ICON-LEGIBILITY-CHECK.md` | Student-facing | Meeting 1, 55-66 | First icon set | Clear shape, sufficient contrast, no essential small text | N/A | Required |
| PWA-R10-03 | `DEPLOYED-MANIFEST-INSPECTION.md` | Shared prompt | Meeting 2 live demo and workshop | Current deployed app | Manifest, icon, metadata, revision, and task evidence | Required | Required |
| PWA-R10-04 | `PARTNER-INSTALLABILITY-REVIEW.md` | Student-facing | Meeting 2, 52-64 | Current deployed configuration | Observation-first review and one author decision | Required | Required |

## Asset relationships

- Students continue their own approved Module 09 repositories. Module 10 has no new student starter.
- `10-installable-reference` is copied from the exact approved Module 09 checkpoint and changes only the document head, manifest, icons, README, and project log.
- The Field Notes task code, storage behavior, optional reference behavior, CSS, and ADR remain byte-identical to Module 09.
- The diagnostic is a small neutral inspection state and is not a student project solution.
- The completed checkpoint serves as the instructor reference, so no duplicate `reference/` directory exists.

## Added code files

### Instructor checkpoint

- `manifest.webmanifest`
- `assets/icons/icon-192.png`
- `assets/icons/icon-512.png`
- two document-head additions in `index.html`

### Focused diagnostic

- `index.html`
- `styles.css`
- `manifest.webmanifest`
- `assets/icons/icon-192.png`
- `assets/icons/icon-512.png`
- `README.md`

## Failure and reset notes

- The diagnostic begins with invalid JSON. After that repair, its absolute icon path illustrates a repository-subpath failure.
- Restore the diagnostic from the package between sections.
- Hard-refresh when rechecking manifest requests.
- No service worker or cache exists in any Module 10 asset.
