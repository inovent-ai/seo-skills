---
name: inovent-competitor-analysis
description: Compare an Inovent.Ai SEO Cloud project with its confirmed competitors using saved analysis, or run competitor discovery, ranked-keyword or keyword-gap analysis on request. Use when asked how the site stacks up against competitors or which keywords competitors win.
---

# Competitor analysis

## Trigger and prerequisites

Use when asked to compare a project with confirmed competitors or run a specific competitor analysis. Select a WEB project using `list_projects` and follow project pagination. Use one exact `project_id` throughout. If no competitors are configured or the domains are ambiguous, ask the user to confirm them first.

## Preflight and bounded workflow

1. Call `get_capabilities`, then `get_project_context`; follow every discovery/checklist page and call `get_project_plan_history` and `get_project_plan_reviews`. Reuse the active plan or create one with `upsert_project_plan`, stable `request_id`, scope, criteria and bounded steps. Stop at human review holds.
2. Call `get_competitors` and follow any continuation; select no more than five confirmed domains. Read `get_competitor_analysis` for retained evidence and record its observation time, operation and result coverage.
3. For fresh provider work, act only on the user's explicit operation request. Use at most three domains for one bounded comparison. `run_competitor_analysis` supports `discover`, `fetch-keywords`, and `gap-analysis`; use only fields valid for the selected operation. For gap analysis, call `get_quota` for `keyword_credits` and explain the snapshot is non-reserving; provider admission and applicable budget remain server-authoritative. Do not imply a numeric price when none is returned.
4. Add a `research` step to the durable plan, targeting the exact competitor domain (or project for multi-domain gap analysis). Call `execute_project_plan_step` with the operation and bounded inputs. Retain the job ID, poll `get_job_status`, then read `get_competitor_analysis` by its returned job identity and follow any result pages. Do not repeat a timed-out write until `get_project_plan_action` and the linked job establish its state.
5. Compare only returned fields for the selected project/domains. Note dates, missing metrics, capped collections and coverage. Offer at most three evidence-backed opportunities, separating observed gaps from recommendations.
6. Checkpoint the plan with result/job IDs, status, limits, blockers and next action using latest expected version.

Never infer a competitor from a domain alone. Do not claim exhaustive market coverage or that absence from a capped set proves a site is not ranking. A plan and job receipt do not authorize adding competitors or applying changes.

## Recovery and output

For missing or stale analysis, tell the user which configured source or refresh is needed. On timeout recover the same plan action/job before retrying. Return confirmed domains, observation dates, coverage, findings, confidence limits and next action; preserve source provenance and label recommendations as inference.
