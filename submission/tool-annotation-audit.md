# MCP tool annotation audit

Generated from the compiled `cloud_api` tool registry (inovent-ai-seo @ 7fc2696, 221 tools) by `scripts/audit-tool-annotations.mjs`.

The Claude Connectors Directory requires every tool to have a `title` and an explicit `readOnlyHint` or `destructiveHint`. OpenAI app review checks the same hints (plus `openWorldHint`).

- Tools missing `title`: **221 / 221**
- Write tools missing `destructiveHint`: **92**
- Tool names over 64 characters: **0**

| Tool | readOnlyHint | destructiveHint | openWorldHint | Missing |
|---|---|---|---|---|
| `strategy_report_template_get` | true | false | — | title |
| `strategy_decision_report_get` | true | false | — | title |
| `read_business_context` | true | false | — | title |
| `update_business_context` | false | — | — | title, destructiveHint |
| `run_aso_operation` | false | — | true | title, destructiveHint |
| `list_aso_resources` | true | false | — | title |
| `read_aso_resource` | true | false | — | title |
| `create_aso_keyword` | false | — | — | title, destructiveHint |
| `update_aso_keyword` | false | — | — | title, destructiveHint |
| `select_aso_competitor` | false | — | — | title, destructiveHint |
| `attach_aso_listing` | false | — | — | title, destructiveHint |
| `create_aso_audit` | false | — | — | title, destructiveHint |
| `calculate_aso_opportunities` | false | — | — | title, destructiveHint |
| `update_aso_recommendation` | false | — | — | title, destructiveHint |
| `save_aso_draft` | false | — | — | title, destructiveHint |
| `apply_aso_draft_proposal` | false | — | — | title, destructiveHint |
| `approve_aso_baseline` | false | — | — | title, destructiveHint |
| `preview_aso_monitoring` | true | false | — | title |
| `save_aso_monitoring` | false | — | — | title, destructiveHint |
| `get_project_plan_history` | true | false | — | title |
| `get_project_plan_reviews` | true | false | — | title |
| `get_project_plan_review` | true | false | — | title |
| `propose_project_plan_revision` | false | — | — | title, destructiveHint |
| `get_project_plan_action` | true | false | — | title |
| `execute_project_plan_step` | false | — | — | title, destructiveHint |
| `get_project_context` | true | false | — | title |
| `upsert_project_plan` | false | — | — | title, destructiveHint |
| `update_project_plan_step` | false | — | — | title, destructiveHint |
| `get_article_evidence` | true | false | — | title |
| `run_article_operation` | false | — | true | title, destructiveHint |
| `get_article_draft` | true | false | — | title |
| `edit_article_draft` | false | — | — | title, destructiveHint |
| `handoff_brief_to_article` | false | — | — | title, destructiveHint |
| `list_cluster_candidates` | true | false | — | title |
| `read_cluster_workspace` | true | false | — | title |
| `list_cluster_proposals` | true | false | — | title |
| `read_cluster_proposal` | true | false | — | title |
| `start_cluster_proposal` | false | — | true | title, destructiveHint |
| `apply_cluster_proposal` | false | — | — | title, destructiveHint |
| `read_seed_cluster_proposal` | true | false | — | title |
| `apply_seed_cluster_proposal` | false | — | — | title, destructiveHint |
| `bulk_assign_cluster_keywords` | false | — | — | title, destructiveHint |
| `recalculate_cluster_coverage` | false | — | — | title, destructiveHint |
| `generate_cluster_briefs` | false | — | true | title, destructiveHint |
| `technical_audit_start` | false | — | true | title, destructiveHint |
| `technical_performance_retry` | false | — | true | title, destructiveHint |
| `technical_audit_list` | true | false | — | title |
| `technical_audit_get` | true | false | — | title |
| `technical_audit_compare` | true | false | — | title |
| `technical_finding_decide` | false | — | — | title, destructiveHint |
| `technical_crawl_pages` | true | false | — | title |
| `technical_crawl_links` | true | false | — | title |
| `technical_page_content` | true | false | — | title |
| `save_research_keywords` | false | — | — | title, destructiveHint |
| `list_keyword_lists` | true | false | — | title |
| `get_keyword_list` | true | false | — | title |
| `create_keyword_list` | false | — | — | title, destructiveHint |
| `add_keywords_to_list` | false | — | — | title, destructiveHint |
| `update_keyword_list` | false | — | — | title, destructiveHint |
| `remove_keywords_from_list` | false | — | — | title, destructiveHint |
| `get_rank_monitoring_summary` | true | false | — | title |
| `list_rank_competitors` | true | false | — | title |
| `list_keyword_tracking` | true | false | — | title |
| `save_keyword_tracking` | false | — | — | title, destructiveHint |
| `estimate_rank_snapshot` | true | false | — | title |
| `preview_rank_snapshot` | true | false | — | title |
| `run_rank_snapshot` | false | — | true | title, destructiveHint |
| `rank_snapshot_status` | true | false | — | title |
| `resume_rank_snapshot` | false | — | true | title, destructiveHint |
| `cancel_rank_snapshot` | false | — | — | title, destructiveHint |
| `preview_rank_retry` | true | false | — | title |
| `retry_rank_snapshot` | false | — | — | title, destructiveHint |
| `get_rank_tracking_schedule` | true | false | — | title |
| `update_rank_tracking_schedule` | false | — | — | title, destructiveHint |
| `list_rank_snapshots` | true | false | — | title |
| `list_rank_occurrences` | true | false | — | title |
| `list_rank_task_outcomes` | true | false | — | title |
| `list_rank_history` | true | false | — | title |
| `start_opportunity_scan` | false | — | true | title, destructiveHint |
| `list_scout_opportunities` | true | false | — | title |
| `read_scout_opportunity` | true | false | — | title |
| `list_opportunity_scan_history` | true | false | — | title |
| `read_opportunity_scan_status` | true | false | — | title |
| `read_ai_visibility_prompts` | true | false | — | title |
| `create_ai_visibility_prompt` | false | — | — | title, destructiveHint |
| `update_ai_visibility_prompt` | false | — | — | title, destructiveHint |
| `delete_ai_visibility_prompt` | false | — | — | title, destructiveHint |
| `read_ai_visibility_settings` | true | false | — | title |
| `update_ai_visibility_settings` | false | — | — | title, destructiveHint |
| `estimate_ai_visibility_run` | true | false | — | title |
| `start_ai_visibility_run` | false | — | true | title, destructiveHint |
| `estimate_failed_ai_visibility_answers` | true | false | — | title |
| `retry_failed_ai_visibility_answers` | false | — | true | title, destructiveHint |
| `read_ai_visibility_run` | true | false | — | title |
| `read_ai_visibility_evidence` | true | false | — | title |
| `read_ai_visibility_overview` | true | false | — | title |
| `read_ai_visibility_quota` | true | false | — | title |
| `start_backlink_sync` | false | — | true | title, destructiveHint |
| `list_backlink_profiles` | true | false | — | title |
| `list_backlink_sync_history` | true | false | — | title |
| `list_referring_domains` | true | false | — | title |
| `list_link_gap_candidates` | true | false | — | title |
| `list_link_prospects` | true | false | — | title |
| `start_link_gap_discovery` | false | — | true | title, destructiveHint |
| `start_link_prospect_verification` | false | — | true | title, destructiveHint |
| `approve_link_gap_candidate` | false | — | — | title, destructiveHint |
| `traffic_sync_start` | false | — | — | title, destructiveHint |
| `traffic_sync_ensure` | false | — | — | title, destructiveHint |
| `traffic_sync_status` | true | false | — | title |
| `traffic_reports_list` | true | false | — | title |
| `traffic_report_history` | true | false | — | title |
| `traffic_report_page` | true | false | — | title |
| `strategy_narrative_get` | true | false | — | title |
| `strategy_narrative_generate` | false | — | — | title, destructiveHint |
| `strategy_decision_report_generate` | false | — | — | title, destructiveHint |
| `strategy_report_artifact_generate` | false | — | — | title, destructiveHint |
| `strategy_report_artifact_get` | true | false | — | title |
| `guided_tasks_list` | true | false | — | title |
| `guided_task_get` | true | false | — | title |
| `guided_task_status_update` | false | — | — | title, destructiveHint |
| `guided_task_verify` | false | — | — | title, destructiveHint |
| `get_local_seo_strength` | true | false | — | title |
| `get_local_business_profile` | true | false | — | title |
| `save_local_business_profile` | false | — | — | title, destructiveHint |
| `get_local_rank_profile` | true | false | — | title |
| `save_local_rank_profile` | false | — | — | title, destructiveHint |
| `list_local_citations` | true | false | — | title |
| `create_local_citation` | false | — | — | title, destructiveHint |
| `update_local_citation` | false | — | — | title, destructiveHint |
| `get_local_citation` | true | false | — | title |
| `record_manual_citation_audit` | false | — | — | title, destructiveHint |
| `get_local_citation_health` | true | false | — | title |
| `preview_local_geo_grid` | true | false | — | title |
| `run_local_geo_grid` | false | — | true | title, destructiveHint |
| `search_local_places` | false | — | true | title, destructiveHint |
| `preview_local_geo_grid_v2` | false | — | — | title, destructiveHint |
| `run_local_geo_grid_v2` | false | — | true | title, destructiveHint |
| `get_local_geo_grid` | true | false | — | title |
| `list_local_geo_grids` | true | false | — | title |
| `resume_local_geo_grid` | false | — | — | title, destructiveHint |
| `cancel_local_geo_grid` | false | — | — | title, destructiveHint |
| `get_local_geo_grid_schedule` | true | false | — | title |
| `update_local_geo_grid_schedule` | false | — | — | title, destructiveHint |
| `list_watched_local_profiles` | true | false | — | title |
| `create_watched_local_profile` | false | — | — | title, destructiveHint |
| `get_watched_local_profile` | true | false | — | title |
| `update_watched_local_profile` | false | — | — | title, destructiveHint |
| `delete_watched_local_profile` | false | — | — | title, destructiveHint |
| `refresh_watched_local_profile` | false | — | true | title, destructiveHint |
| `list_watched_local_snapshots` | true | false | — | title |
| `get_local_gbp_profile` | true | false | — | title |
| `get_local_gbp_reviews` | true | false | — | title |
| `get_local_gbp_posts` | true | false | — | title |
| `get_local_gbp_performance` | true | false | — | title |
| `get_local_gbp_search_keywords` | true | false | — | title |
| `list_publishing_connections` | true | false | — | title |
| `list_publications` | true | false | — | title |
| `publish_article` | false | — | true | title, destructiveHint |
| `update_publication` | false | — | true | title, destructiveHint |
| `unpublish_article` | false | true | true | title |
| `reconcile_publication` | false | — | true | title, destructiveHint |
| `list_content_calendar` | true | false | — | title |
| `get_content_calendar_item` | true | false | — | title |
| `reschedule_calendar_item` | false | — | — | title, destructiveHint |
| `handoff_article_to_calendar` | false | — | — | title, destructiveHint |
| `update_editorial_metadata` | false | — | — | title, destructiveHint |
| `get_content_calendar_schedule` | true | false | — | title |
| `update_content_calendar_schedule` | false | — | — | title, destructiveHint |
| `autopilot_settings_get` | true | false | — | title |
| `autopilot_settings_update` | false | — | — | title, destructiveHint |
| `autopilot_pause` | false | — | — | title, destructiveHint |
| `autopilot_steering_get` | true | false | — | title |
| `autopilot_steering_update` | false | — | — | title, destructiveHint |
| `autopilot_memory_get` | true | false | — | title |
| `autopilot_runs_list` | true | false | — | title |
| `autopilot_run_start` | false | — | — | title, destructiveHint |
| `autopilot_run_get` | true | false | — | title |
| `autopilot_run_cancel` | false | true | — | title |
| `autopilot_plan_get` | true | false | — | title |
| `autopilot_approvals_list` | true | false | — | title |
| `autopilot_approval_apply` | false | — | — | title, destructiveHint |
| `autopilot_approval_dismiss` | false | — | — | title, destructiveHint |
| `get_aso_project_profile` | true | false | — | title |
| `get_aso_store_listings` | true | false | — | title |
| `get_aso_snapshots` | true | false | — | title |
| `get_aso_keywords` | true | false | — | title |
| `get_aso_competitors` | true | false | — | title |
| `get_aso_drafts` | true | false | — | title |
| `get_aso_baselines` | true | false | — | title |
| `get_aso_audits` | true | false | — | title |
| `get_aso_recommendations` | true | false | — | title |
| `get_aso_observations` | true | false | — | title |
| `get_site_overview` | true | false | — | title |
| `get_topic_clusters` | true | false | — | title |
| `query_pages` | true | false | — | title |
| `get_audit_issues` | true | false | — | title |
| `get_competitors` | true | false | — | title |
| `get_competitor_analysis` | true | false | — | title |
| `run_competitor_analysis` | false | — | true | title, destructiveHint |
| `run_keyword_research` | false | — | true | title, destructiveHint |
| `get_keyword_research` | true | false | — | title |
| `get_job_status` | true | false | — | title |
| `get_job_result` | true | false | — | title |
| `get_job_result_row` | true | false | — | title |
| `cancel_job` | false | true | — | title |
| `get_quota` | true | false | — | title |
| `estimate_keyword_research` | true | false | — | title |
| `get_capabilities` | true | false | — | title |
| `get_keywords` | true | false | — | title |
| `get_backlinks` | true | false | — | title |
| `get_gsc_performance` | true | false | — | title |
| `get_ga4_metrics` | true | false | — | title |
| `get_content_items` | true | false | — | title |
| `get_rank_history` | true | false | — | title |
| `get_page_links` | true | false | — | title |
| `search_page_content` | true | false | — | title |
| `rag_search` | true | false | — | title |
| `create_content_brief` | false | — | — | title, destructiveHint |
| `create_content_item` | false | — | — | title, destructiveHint |
| `create_seo_task` | false | — | — | title, destructiveHint |
| `list_projects` | true | false | — | title |
