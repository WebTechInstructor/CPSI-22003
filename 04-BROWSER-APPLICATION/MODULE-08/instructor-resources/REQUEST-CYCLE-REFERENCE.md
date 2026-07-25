---
---

# Request Cycle Reference

## One Bounded Sequence

```js
try {
  const response = await fetch("data/availability.json");
  if (!response.ok) throw new Error(`Request failed: ${response.status}`);

  const data = await response.json();
  // Validate the expected shape, match by stable ID, then render.
} catch (error) {
  console.error("Availability enhancement failed.", error);
  // Render a concise fallback while static content remains available.
}
```

## State Questions

Before editing code, identify:

- What does the user see while the request is pending?
- What counts as a usable response?
- How is each update matched to the correct existing card?
- What does a service show when no update applies?
- What remains available when the request or data cannot be used?

## Guardrails

- Use `data/availability.json`, not a leading-slash path.
- Check `response.ok` before `response.json()`.
- Match by the existing service ID, never array position.
- Update only the optional availability region.
- Keep raw error details in the console.
- Do not add retries, polling, caching, a framework, or a generic API layer.
