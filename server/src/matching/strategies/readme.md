# `server/src/matching/strategies/`

Polymorphic scoring strategies. Each extends the abstract `ScoringStrategy` and returns `{ value ∈ [0,1], details }`.

| File | Default weight | Measures |
|---|---|---|
| `ScoringStrategy.js` | — | Abstract base (cannot be instantiated) |
| `SkillMatchStrategy.js` | 0.35 | How well the candidate fills the team's gaps |
| `InterestAlignmentStrategy.js` | 0.20 | Overlap with the project's domains |
| `AvailabilityStrategy.js` | 0.15 | Weekly hours and shared time blocks |
| `ExperienceStrategy.js` | 0.15 | Closeness to target experience |
| `TeamBalanceStrategy.js` | 0.15 | Coverage gain minus redundancy |
