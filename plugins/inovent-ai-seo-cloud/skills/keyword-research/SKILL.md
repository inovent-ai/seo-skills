---
name: keyword-research
description: Analyze saved keyword evidence in Inovent.AI SEO Cloud to rank opportunities and gaps, and run metered keyword research only when the user authorizes it. Use when asked what keywords to target, for search volume or difficulty, or to find keyword opportunities.
---

# Keyword research

## Trigger and prerequisites

Use when asked to review keyword opportunities or run a specific keyword research operation. Select one project with `list_projects`, following every `next` page until the match is resolved; retain its exact `project_id`. Provider research is English-only and requires a user request, capability, quota and server admission.

## Your AI or SEO Cloud AI

Generate keyword ideas with your own model by default, then measure them with `run_keyword_research` operations `research`, `detail` or `historical-volume`, which use the keyword data provider and no AI. Operation `ai-ideation` uses SEO Cloud AI, which is off for MCP clients unless an organization admin turns it on in Settings > MCP and is never included in SEO.Ai MCP. Use it only when the user asks for it; if it returns `MCP_MANAGED_AI_DISABLED` or `MCP_PLAN_AI_UNAVAILABLE`, brainstorm the ideas yourself and look them up with `research`.

## Preflight and bounded workflow

1. Call `get_capabilities`; then call `get_project_context` and follow every discovery and checklist page. Read the whole retained checklist, and call `get_project_plan_history` and `get_project_plan_reviews` for that plan. Reuse the active plan. If none exists, create one with `upsert_project_plan` (stable `request_id`, objective, scope, success criteria and bounded checklist) before project work. Preserve attempted/completed work and stop at a human review hold.
2. Call `get_keywords` with `limit: 100`, following `next` with the same project, filters, ordering and limit. Restart if the collection revision changes. Read at most five pages (500 rows); report the remaining cursor and uncovered count when capped.
3. If the user requested new metrics, prepare one bounded `run_keyword_research` action (up to 100 distinct terms for this workflow; research terms max 80 characters/10 words) and call `estimate_keyword_research` plus `get_quota`. Explain the returned estimate/balance is non-reserving and that admission is checked again. Require explicit user authorization before provider work. Add a `research` checklist step targeting the exact term or project scope, then use `execute_project_plan_step` with the matching tool and retained arguments. Do not call the direct write tool outside the plan for this skill.
4. Persist the returned job ID in the plan receipt. Poll with `get_job_status`; after success, read `get_keyword_research` in pages of at most 50, following every `next` page (maximum 10 pages) to cover the requested bounded result. On timeout or lost receipt, inspect `get_project_plan_action` and the retained job before retrying the same step; never dispatch a duplicate. Do not treat suggestions as researched metrics.
5. Use `get_gsc_performance` only when first-party performance is relevant; retain its time window and continuation. Use `get_competitor_analysis` only when requested or material, stating its saved analysis date/coverage. Compare intent, volume/difficulty, and GSC clicks/impressions/position as separate measures; never add or average unlike metrics.
6. If the user explicitly asks to save selected terms, confirm the exact selection, checkpoint a separate planned step, and call `save_research_keywords` directly with the completed `job_id` and at most 100 selected terms. This adapter is not in the plan executor's action allowlist, so do not try to wrap it in `execute_project_plan_step`. Verify selected records with `get_keywords` and checkpoint the returned evidence; never save terms implicitly.

Do not call saved metrics fresh market research. Do not claim locale, current demand, or provider-derived estimates unless the source returns them. A durable plan records intent and results but does not grant permission, reserve quota, or prove a research outcome. Never treat a tool listed in this skill as authorization.

## Recovery and output

If keywords, integration data, or current metrics are absent, give the missing prerequisite instead of filling in estimates. Mark stale, partial, and capped results. On provider/API failure, checkpoint the blocker and next action in the plan; continue only with independent returned sources. Return a short ranked opportunity set with source, date range, intent, evidence, caveats, and one next action; separate measured observations from AI inference. Update the plan checkpoint with completed reads, result/job IDs, limitations and next action using the latest expected version. Report outputs only after the server confirms them.
