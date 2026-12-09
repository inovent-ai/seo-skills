---
name: inovent-keyword-clustering
description: Review saved topic clusters in Inovent.Ai SEO Cloud and run a cluster proposal from selected keywords, then optionally apply groups or generate briefs on request. Use when grouping keywords into topics, planning pillar pages, or checking topical coverage.
---

# Keyword clustering

## Trigger and prerequisites

Use when asked to review existing clusters or generate a proposal from saved terms. Confirm one WEB project via `list_projects`, follow continuation pages, and retain its exact `project_id`.

## Your AI or SEO Cloud AI

Group keywords with your own model by default. SEO Cloud AI is off for MCP clients unless an organization admin turns it on in Settings > MCP, and SEO.Ai MCP never includes it. To cluster with your own AI: read the saved keywords (step 2), propose groups from observed terms, intent and returned metrics, and present them as suggestions. When the user approves the groups, save them with `save_cluster_proposal` (a hub keyword ID and 2–100 saved, unassigned keyword IDs per group, stable `requestId`), confirm which groups to create, and create the clusters with `apply_cluster_proposal`. Use `bulk_assign_cluster_keywords` to add keywords to clusters that already exist, and write briefs yourself with `create_content_brief`. Use `start_cluster_proposal` and `generate_cluster_briefs` (steps 3–5) only when the user asks for SEO Cloud's AI and the tools are available; if a call returns `MCP_MANAGED_AI_DISABLED` or `MCP_PLAN_AI_UNAVAILABLE`, continue with your own AI instead of retrying.

## Preflight and bounded workflow

1. Call `get_capabilities`, then `get_project_context`; follow every discovery and checklist page. Read `get_project_plan_history` and `get_project_plan_reviews`. Reuse the active plan or create one with `upsert_project_plan`, stable `request_id`, scope, success criteria and bounded steps. Do not duplicate plans or overwrite attempted/completed actions.
2. Read `get_keywords` and `get_topic_clusters`, each with a bounded limit (100 keywords, 50 clusters); follow every `next` with unchanged filters/revision. Read at most five pages each and label any remaining data unreviewed. Compare locale and intent only when explicitly returned.
3. If the user requested a new proposal, select at most 100 eligible saved keyword IDs from the reviewed pages. Explain the operation is metered and `get_quota` is a non-reserving snapshot; the server rechecks quota and permissions. Require explicit user authorization. Create an `organize` checklist step whose target is `{type: "keyword-set", id: SHA256(JSON.stringify(sortedUniqueKeywordIds)), revision: null}` (the server canonicalizes object keys but preserves array order); then invoke `start_cluster_proposal` through `execute_project_plan_step` with those IDs and bounded `minClusterSize`. Never send unreviewed IDs or infer locale/intent. If the exact target cannot be formed, stop and report the blocker rather than bypassing the plan.
4. Retain the returned job ID. Poll `get_job_status`, then use `list_cluster_proposals` and `read_cluster_proposal` to inspect the saved proposal. Report proposed groups as suggestions only; `start_cluster_proposal` does not apply them.
5. Applying selected groups or generating briefs is a separate user decision. Before generation, confirm exact cluster ID/version and selected keyword IDs, update the plan with a `generate` step, and execute `generate_cluster_briefs` through the plan only when the step target matches that cluster revision. Do not apply a proposal as an implicit consequence of asking for analysis.
6. Checkpoint job/proposal IDs, coverage, outcome, blockers and next action in the durable plan using the latest expected version.

Do not call a suggestion a saved cluster. A plan records intent/progress but does not grant permissions or reserve quota. Never present an unapplied proposal as a changed cluster; normal server authorization and human-review holds still apply.

## Recovery and output

If no clusters exist, explain that and label candidates as unpersisted suggestions. If data is capped, stale, or partial, include the coverage limit. If a call times out, recover the same plan action and job before retrying; never create a second proposal. If either source fails, do not infer missing membership. Return existing clusters, proposal status, gaps, rationale tied to observed terms, evidence provenance, and next supported action.
