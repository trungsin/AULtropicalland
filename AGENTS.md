# AGENTS.md

Shared context for **OMP (primary)** and **Google Antigravity (backup/failover)**.
OMP reads this natively; Antigravity reads it as human-readable context. **No secrets here.**

## PROJECT
AULtropicalland

## CURRENT GOAL
<edit me>

## ARCHITECTURE (agent stack)
```
USER -> AgentKit -> OMP PRIMARY
        Claude PLAN | Grok CRITIC/driver | GPT EXECUTE (gpt-6-astra) -> review(Claude) -> RESULT
BACKUP: preserve git state -> refresh AGENTS.md -> Antigravity -> continue
```
No project `.omp/config.yml` -> inherits GLOBAL routing. Do not add one unless intentionally diverging.

## IMPORTANT CONSTRAINTS
- One agent edits the working tree at a time. Parallel -> `git worktree add ../AULtropicalland-agy`.
- No secrets in this file or git. OMP and Antigravity credentials stay independent.
- Antigravity is REVIEW-ONLY as second opinion unless asked to edit.

## HANDOFF PROCEDURE
- `omp-handoff status` | `omp-handoff to-agy ["note"]` | `omp-handoff to-omp ["note"]`

## COMPLETED
- <edit me>

## REMAINING
- <edit me>

## KNOWN ISSUES
- <edit me>

## TEST STATUS
- Not run yet.

<!-- HANDOFF:auto:start -->
## HANDOFF (auto) — 2026-09-14 14:51
- Branch: `feat-company-website`
- Goal: project setup
- Staged: 0 file(s)
- Unstaged: 3 file(s)
- Untracked: 2 file(s)
- Fill in: COMPLETED / REMAINING / KNOWN ISSUES / TEST STATUS
<!-- HANDOFF:auto:end -->
