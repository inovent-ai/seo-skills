---
name: backlinks
description: Review saved backlink evidence in Inovent.Ai SEO Cloud (backlink profile, referring domains, sync history), find competitor link-gap opportunities, and start a metered backlink sync, gap discovery or prospect verification on request. Use when asked about backlinks, referring domains, link gaps, link building prospects or link quality.
---

# Backlinks

## Trigger and prerequisites

Use when asked to review the backlink profile, compare link opportunities against competitors, or refresh backlink data. Select one WEB project with `list_projects`, following every `next` page; retain its exact `project_id`. Gap discovery uses only competitors already saved on the project; if none exist, ask the user to confirm competitors first. Use a stable `requestId` per intended operation and never reuse one for a different target or selection.

## Preflight and bounded workflow

1. Call `get_capabilities`, then `get_project_context`; follow all plan discovery/checklist pages and call `get_project_plan_history` and `get_project_plan_reviews`. Reuse the active plan or create one with `upsert_project_plan`. Stop if a human review is pending.
2. Read saved evidence only: `list_backlink_profiles` (limit at most 100), `list_backlink_sync_history` and `list_referring_domains`, following `continuation_cursor` with the same project and limit. Read links with `get_backlinks` (limit at most 500; optional `quality_type` and `source` of `gsc` or `csv`), following continuations with the same filters and `revision`. Record each source, sync time and whether pages remain; never present a capped or single-source sample as the full profile.
3. For on-site link context, `get_page_links` or `technical_crawl_links` read retained crawl links (internal and external, with anchor text and location) for a selected `audit_id`. Follow `next` with the same project and `revision`. `evidenceLimited` means the graph is not exhaustive; these are links found on crawled pages, not third-party backlinks.
4. Review gap opportunities with `list_link_gap_candidates` and `list_link_prospects` (follow `continuation_cursor`). Candidates are staged for review; describe them as candidates, not confirmed opportunities.
5. Before any refresh, explain that `start_backlink_sync` (project domain or a saved competitor `target`), `start_link_gap_discovery` (at most 5 saved competitor IDs) and `start_link_prospect_verification` (at most 100 saved prospect IDs, no outreach is sent) are metered and server-admitted. Check `get_quota` where relevant and do not infer numeric cost. Only after an explicit request, add a step and call the operation through `execute_project_plan_step` where supported. Poll `get_job_status` and reconcile by re-reading the saved evidence before reporting completion.
6. Promote a staged candidate with `approve_link_gap_candidate` only when the user names that exact candidate; pass its current `version` and re-read afterwards. Never approve in bulk or by inference.
7. Checkpoint reviewed profiles, sync and job IDs, coverage limits and next action in the durable plan with the latest expected version.

Reading saved evidence starts no syncs or provider queries. This skill never sends outreach, contacts site owners or places links. Plan writes track work but do not authorize metered operations.

## Recovery and output

On timeout, inspect `get_project_plan_action` and the linked job before retrying; never start a replacement sync because a response was lost. If a source such as Search Console or CSV is not connected or empty, mark it unavailable rather than zero. Return profile and sync times, referring-domain and link findings with their source, link-gap candidates and prospect status, coverage limits and next step. Separate facts from recommendations, and do not claim authority, spam or quality scores the tools did not return.
