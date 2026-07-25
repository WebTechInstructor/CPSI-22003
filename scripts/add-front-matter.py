from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

SKIP_DIRECTORIES = {
    ".git",
    "_site",
    "node_modules",
    "vendor",
}

updated = 0
skipped = 0

for path in ROOT.rglob("*.md"):
    if any(part in SKIP_DIRECTORIES for part in path.parts):
        continue

    text = path.read_text(encoding="utf-8-sig")

    # Preserve files that already contain YAML front matter.
    if text.startswith("---\n") or text.startswith("---\r\n"):
        skipped += 1
        continue

    path.write_text(
        f"---\n---\n\n{text}",
        encoding="utf-8",
    )

    print(f"Updated: {path.relative_to(ROOT)}")
    updated += 1

print()
print(f"Updated files: {updated}")
print(f"Already processed: {skipped}")