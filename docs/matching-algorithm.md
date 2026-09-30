# ProjectMate — Matching Engine & Algorithms

## 1. Overview
The Smart Matching Engine uses the **Strategy Pattern** with an abstract base class (`ScoringStrategy`) and five distinct polymorphic concrete strategies.
The engine calculates an overall compatibility score in `[0, 100]` with complete factor explainability.

## 2. Weights and Formulas
| Strategy | Weight | Formula |
|---|---|---|
| **SkillMatchStrategy** | 0.35 | `Σ tᵢ · min(cand_prof / min_prof, 1) / Σ tᵢ` over team gaps (`tᵢ = weightᵢ × severityᵢ`) |
| **InterestAlignmentStrategy** | 0.20 | `|cand.interests ∩ project.domains| / |project.domains|` (0.5 if domains empty) |
| **AvailabilityStrategy** | 0.15 | `0.6 · min(hours/req_hours, 1) + 0.4 · mean_members(min(sharedSlots / 4, 1))` |
| **ExperienceStrategy** | 0.15 | `1 − |cand.exp − target| / 4` (target defaults to rounded team average or 3) |
| **TeamBalanceStrategy** | 0.15 | `0.7 · gain + 0.3 · (1 − redundancy)` |

## 3. Gap Analysis
- `coverage(r) = min(best[r.skill] / r.minProficiency, 1)`
- `severity(r) = 1 - coverage(r)`
- `overall = Σ w_r · coverage(r) / Σ w_r`
- Missing categories: category coverage == 0
- Strong categories: category coverage >= 1
