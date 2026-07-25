---
---

# Supplied Availability Data

## Purpose

Provide the neutral, publishable JSON resource students copy into `data/availability.json` inside their continuing Campus Service Finder repository.

## Data Contract

- Root object: one `services` array.
- Each item: a stable `id` string and an `availability` value.
- `availability`: a short public string or `null` for an intentional no-update condition.
- A service omitted from the array also receives the no-update interface result.

The values are course demonstration content, not live institutional claims. The file contains no secrets, credentials, identity data, or private information.

## Student Boundary

Students receive this JSON file, but they implement the request, response check, parsing, validation, ID matching, rendering, failure handling, and verification in their own approved Module 07 repository.

## Deployment

Keep the file at `data/availability.json` and request it with the relative path `data/availability.json`. The path is safe for a GitHub Pages repository subdirectory.

## Verification

Serve the repository through local HTTP, open the JSON URL directly, inspect the Network response, and repeat the check on GitHub Pages.

## Reset

Restore this file from the delivery kit if it is renamed, removed, or intentionally malformed during testing.
