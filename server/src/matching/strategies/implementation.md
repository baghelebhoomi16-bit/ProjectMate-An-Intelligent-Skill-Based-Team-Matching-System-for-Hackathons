# `server/src/matching/strategies/` — Implementation Notes

- Implements Strategy Pattern with polymorphic `score(candidate, context)` methods.
- Guarantees return value in `[0, 1]` with explanation `details`.
- Validates weights in base constructor.
