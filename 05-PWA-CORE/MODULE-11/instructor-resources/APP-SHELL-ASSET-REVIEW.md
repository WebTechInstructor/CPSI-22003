---
---

# App-Shell Asset Review

Use this before adding a path to the install-time cache.

## Primary-task question

What must the browser load so the previously visited application can present and complete its core task?

## Include only when required

- root document or known entry document;
- task CSS;
- JavaScript modules required by the task;
- manifest and required local icons when they belong to the reviewed shell;
- one small same-repository file only when the core task cannot work without it.

## Usually exclude in this module

- third-party scripts, fonts, analytics, or APIs;
- optional current information;
- arbitrary future routes;
- every request seen in Network;
- user-generated content stored outside the shell;
- resources added only because an example cached them.

## Evidence check

For every path, answer:

1. Which visible part of the primary task needs it?
2. Is the path correct from the worker's registration scope?
3. Does it return successfully through local HTTP and the deployed site?
4. Is it same-origin and under this application's control?
5. What happens if it is omitted?

A short explainable list is stronger than broad unexplained caching.
