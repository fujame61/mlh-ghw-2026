# Branching model

- `main` — always deployable / working. Protected: no direct commits.
- `feature/<short-name>` — all new work, branched from `main`.
- `fix/<short-name>` — bug fixes.
- Merge via pull request only, with at least one review.
- Delete the branch after merge.
