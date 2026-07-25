---
---

# Module 10 Instructor Notes: Teaching Flow

**Module:** Web App Manifests and Installability  
**Schedule:** Two 75-minute meetings  
**Working mode:** Individual manifest configuration, deployed inspection, and primary-task preservation  
**Required start:** The approved Module 09 task, repository, live URL, and architecture

# Module boundary

Module 10 adds installed-app presentation metadata to an already useful web application. It does not add runtime resilience. Students must preserve the accessible primary task while adding one valid manifest and two functional icon assets.

The Field Notes Tracker is instructor-only. Students work in their own Module 09 repositories.

## Instructor preparation

- Serve `10-installable-reference` through local HTTP and keep its Module 09 starting state available for comparison.
- Open the deployed instructor example when an authenticated GitHub Pages repository is available.
- Confirm the classroom browser's current manifest inspection location without promising a universal interface.
- Prepare `manifest-path-and-json-failure` in its original broken state.
- Keep the Network panel visible during path checks.
- Verify that no service-worker file or registration exists in any Module 10 asset.

# Meeting 1: Describe the existing application accurately

## 0-10 minutes: Separate the three PWA layers

**Learning target:** Students can distinguish the app task, manifest presentation, and future offline runtime.

Use one three-part statement:

1. The HTML, CSS, and JavaScript deliver the user task.
2. The manifest describes installed-app identity and launch presentation.
3. A later service worker can support a bounded previously loaded offline state.

Ask students to identify which layer currently exists in their repository. Correct any claim that a manifest alone creates offline support.

**Student evidence:** One sentence explaining what the manifest will add and what it will not add.

## 10-24 minutes: Live manifest demonstration

**Start:** Exact approved `09-vertical-slice-reference`.

**Live changes:**

1. Add `<link rel="manifest" href="./manifest.webmanifest">`.
2. Add a matching theme-color meta value.
3. Create valid JSON with `name`, `short_name`, `description`, `start_url`, `scope`, `display`, `background_color`, `theme_color`, and two icon entries.
4. Add the 192 and 512 PNG icons.
5. Reload through HTTP and inspect the manifest request.

Use `MANIFEST-FIELD-AND-PATH-REFERENCE.md` while narrating why every value belongs to this application rather than copied boilerplate.

**Stop point:** Do not add registration code, worker files, caches, install buttons, or offline language.

**Verification:** Manifest and icon requests return successfully, then the existing observation task still works.

## 24-32 minutes: GitHub Pages path model

**Learning target:** Students can reason from the deployed application URL rather than from a local filesystem guess.

Draw the repository-hosted relationship:

```text
https://username.github.io/repository-name/
  index.html
  manifest.webmanifest
  assets/icons/icon-192.png
```

Compare:

- `./manifest.webmanifest`, which remains inside the application path;
- `/manifest.webmanifest`, which begins at the domain root and can leave the repository subpath;
- `./` for a start URL and scope tied to the manifest location.

Use a real deployed URL when available. Emphasize that local success does not prove repository-subpath success.

**Transition:** Students now configure one field and one path at a time in their own projects.

## 32-55 minutes: Manifest workshop

Student actions:

- Create one valid `manifest.webmanifest` with no comments.
- Choose project-fit name, short name, display mode, colors, start URL, and scope.
- Link it from the document head.
- Add the required icon files and entries.
- Serve locally through HTTP.
- Inspect requests before making additional changes.

Instructor circulation priorities:

1. Invalid JSON or comments.
2. Absolute or case-mismatched paths.
3. Copied app names, colors, or descriptions unrelated to the task.
4. Start URL or scope that leaves the deployed project boundary.
5. Manifest work that has broken the existing task.
6. Decorative extras before the required fields work.

**Observable evidence:** The manifest and both icons load locally, and the student can explain each required field.

## 55-66 minutes: Icon and metadata check

Use `ICON-LEGIBILITY-CHECK.md` in pairs.

Reviewers check:

- whether the full and short names remain recognizable;
- whether the icon is understandable without small text;
- whether contrast and shape remain clear at small size;
- whether the icon and metadata describe the same project.

Authors record one accepted revision or explain why no change is needed. Keep critique focused on recognition and access, not visual taste.

## 66-75 minutes: Commit and deployment checkpoint

Students must show before leaving:

- valid local manifest request;
- both icon requests;
- existing primary task completion;
- one coherent configuration commit;
- current GitHub Pages deployment initiated or updated;
- a short project-log note naming what remains to verify on the live site.

Close with the rule: a successful manifest request never replaces task verification.

# Meeting 2: Inspect deployment without overclaiming

## 0-12 minutes: Broken JSON and path warm-up

Use `broken/manifest-path-and-json-failure`.

Sequence:

1. Reproduce the manifest parse failure.
2. Inspect the request and response rather than guessing.
3. Repair the malformed JSON.
4. Reveal the repository-root icon path problem.
5. Repair the path relative to the application.
6. Repeat the request checks.

Require students to name whether the evidence indicates a missing resource, malformed JSON, or an unsuitable field value.

**Stop point:** The diagnostic ends after manifest and icon requests. It does not add a service worker.

## 12-26 minutes: Live deployed verification

Use `DEPLOYED-MANIFEST-INSPECTION.md` and an instructor-owned GitHub Pages deployment when available.

Demonstrate this order:

1. Open the live app and complete the primary task.
2. Confirm the live URL includes the expected repository subpath.
3. Inspect the manifest request status and response.
4. Inspect both icon requests.
5. Inspect manifest metadata in browser tools where available.
6. Compare the live values to the source file.
7. Observe an install affordance only if one appears.
8. State explicitly that offline behavior has not been added.

If authenticated deployment is unavailable, demonstrate locally and retain live deployment as a manual release check.

## 26-52 minutes: Repair and verification workshop

Student actions:

- Open the deployed app.
- Complete the existing primary task.
- Inspect manifest and icon requests.
- Correct invalid JSON, wrong MIME response, case mismatch, start URL, scope, metadata, or icon path issues.
- Push the smallest repair.
- Reopen the live site and repeat the same checks.
- Confirm keyboard and responsive task behavior remain intact.

Instructor circulation priorities:

1. Deployed task failure.
2. Manifest or icon request failure.
3. Repository-subpath mismatch.
4. Invalid or copied metadata.
5. Icon legibility issue.
6. Chasing browser install UI instead of verifiable configuration.

**Observable evidence:** A live manifest and two live icon requests plus a still-working primary task.

## 52-64 minutes: Partner installability review

Use `PARTNER-INSTALLABILITY-REVIEW.md`.

The reviewer reports observations only:

- app identity is understandable;
- primary task still works;
- manifest and icon requests resolve;
- deployed paths remain inside the project;
- browser-specific evidence is labeled as observed, not universal.

The author records one accepted or declined revision with a reason.

## 64-75 minutes: Evidence, log, and bridge

Students must show before leaving:

- repository URL and unchanged live URL from Module 09;
- live primary-task completion;
- valid manifest response;
- both required icon responses;
- project-fit metadata;
- concise `PROJECT_LOG.md` entry naming observed evidence;
- no service worker, cache, or offline claim.

Bridge to Module 11:

- The exact current state continues.
- Next week adds supported-context registration and one bounded app-shell cache.
- The manifest does not become an offline strategy.

# Common intervention language

| Situation | Instructor response |
| --- | --- |
| Student calls the manifest a PWA switch | "Show me what the manifest describes, then name the runtime behavior that still does not exist." |
| Local request works but Pages fails | "Start from the live URL and inspect the requested path before changing code." |
| Manifest contains comments or trailing commas | "Validate the response as JSON. Do not debug browser UI until parsing succeeds." |
| Short name is generic or clipped | "What must remain recognizable in a compact installed label?" |
| Icon includes tiny lettering | "Remove the text and keep one shape that still reads at small size." |
| Student adds an install button | "Remove the workaround. Verify the manifest, icons, and existing task first." |
| Student adds a service worker | "Restore the Module 10 boundary. Runtime caching begins next week." |
| Browser shows no install control | "Record what the browser did, but grade the configuration and deployed evidence you can verify." |

# Instructor observation opportunity

Record whether students can separate manifest metadata from offline behavior after direct Network inspection. Note which repository-subpath mistakes persist, whether icon critique improves recognition reasoning, and whether configuration work causes regressions in the established task.
