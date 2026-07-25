---
---

# Saved State Shape and Privacy

## Store the smallest useful value

Use one collection of supplied service identifiers:

```js
["academic-success", "campus-pantry"]
```

The HTML already contains the service name, description, hours, location, and action. Restore the interface from the IDs rather than storing duplicate card content.

## Appropriate for this exercise

- supplied service IDs;
- one array serialized as JSON; and
- one clearly named storage key.

## Do not store

- names, email addresses, passwords, or identity data;
- private notes or form values;
- service-card HTML or DOM objects;
- authentication tokens or credentials; or
- every temporary interface setting.

## Explain before checkoff

1. What is the single source of truth?
2. Why is the stored value sufficient?
3. What happens when the value is missing or unusable?
4. How does a user remove the preference?
