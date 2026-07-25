---
---

# Responsive CSS Primitives

## Flexible page wrapper

```css
.page-shell {
  width: min(100% - 2rem, 72rem);
  margin-inline: auto;
}
```

## Readable measure

```css
.intro-copy {
  max-width: 65ch;
}
```

## Wrapping control group

```css
.category-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}
```

## Flexible repeated cards

```css
.service-list {
  display: grid;
  gap: 1rem;
  grid-template-columns:
    repeat(auto-fit, minmax(min(100%, 18rem), 1fr));
}
```

## Content-driven wider adjustment

```css
@media (min-width: 48rem) {
  /* Add only the change the content can now support. */
}
```

Before keeping a rule, state the layout condition it solves and test it at several widths.
