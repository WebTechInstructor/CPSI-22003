from pathlib import Path
import re

ROOT = Path(__file__).resolve().parent.parent
INDEX = ROOT / "index.html"

html = INDEX.read_text(encoding="utf-8")

pattern = re.compile(
    r'(?P<prefix>href=["\'][^"\']+?)'
    r'\.md'
    r'(?P<suffix>(?:[?#][^"\']*)?["\'])',
    flags=re.IGNORECASE,
)

updated_html, count = pattern.subn(
    r"\g<prefix>.html\g<suffix>",
    html,
)

INDEX.write_text(updated_html, encoding="utf-8")

print(f"Updated {count} Markdown links in index.html")