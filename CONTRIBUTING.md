# Contributing — المساهمة

## Add your card (3 minutes)

1. Fork the repo.
2. Add `developers/<your-github-username>.json` (copy the example in the README).
3. Open a PR titled `Add <your-github-username>`.

CI will validate your file. If it fails, the log tells you exactly what to fix — push a fix to the same branch and it re-checks automatically.

### Common mistakes
- File name ≠ `github` field → rename the file to match your username exactly (lowercase).
- Trailing comma in JSON → remove it.
- `stack` as a string → it must be an array: `["Laravel", "React"]`.
- Portfolio without `https://` → add it.

## Improve the wall itself

Design, search/filter, translations, accessibility — all welcome.
- Keep the site dependency-free (plain HTML/CSS/JS in `site/`).
- Run `node scripts/validate.mjs` before opening a PR.
- One change per PR, with a screenshot for visual changes.

## بالعربي

اعمل Fork، ضيف ملفك في `developers/` باسم اليوزر بتاعك على GitHub، وافتح PR. لو الـCI قال في غلطة، صلحها في نفس الـbranch وهيعيد الفحص لوحده. متعدلش ملف حد غيرك.
