# Profile tooling

Dependency-free helpers in `scripts/lib/`, each covered by a test in `test/`:

- `github-username.mjs` — validate usernames; build profile and avatar URLs.
- `stack.mjs` — normalize and validate the 1-8 stack tags on a card.
- `country.mjs` — the 22 Arab countries and their flag emoji.
- `social.mjs` — bare Twitter/LinkedIn usernames to profile URLs.
- `duplicates.mjs` — detect duplicate GitHub usernames and names.
- `search-text.mjs` — Arabic-aware search normalization (hamza, diacritics, ة/ه, ى/ي).
- `card-sort.mjs` — stable Arabic/English card ordering.
- `profile-stats.mjs` — totals, countries, and top stack tags.

Run `node --test`, `node scripts/validate.mjs`, and `node scripts/stats.mjs`.
