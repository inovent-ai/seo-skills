# MCP tool annotation audit

Generated from the compiled `cloud_api` tool registry (inovent-ai-seo @ 6e03ff7, 221 tools) by `scripts/audit-tool-annotations.mjs`.

The Claude Connectors Directory requires every tool to have a `title` and an explicit `readOnlyHint` or `destructiveHint`. OpenAI app review checks the same hints (plus `openWorldHint`).

- Tools missing `title`: **0 / 221**
- Tools missing an explicit `destructiveHint`: **0**
- Tools missing an explicit `openWorldHint`: **0**
- Tool names over 64 characters: **0**

| Tool | Title | readOnlyHint | destructiveHint | openWorldHint | Missing |
|---|---|---|---|---|---|
| `strategy_report_template_get` | Get Report Template | true | false | false | ok |
| `strategy_decision_report_get` | Get Decision Report | true | false | false | ok |
| `read_business_context` | Read Business Context | true | false | false | ok |
| `update_business_context` | Update Business Context | false | true | false | ok |
| `run_aso_operation` | Run ASO Operation | false | false | true | ok |
| `list_aso_resources` | List ASO Resources | true | false | false | ok |
| `read_aso_resource` | Read ASO Resource | true | false | false | ok |
| `create_aso_keyword` | Create ASO Keyword | false | false | false | ok |
| `update_aso_keyword` | Update ASO Keyword | false | true | false | ok |
| `select_aso_competitor` | Select ASO Competitor | false | true | false | ok |
| `attach_aso_listing` | Attach ASO Listing | false | false | false | ok |
| `create_aso_audit` | Create ASO Audit | false | false | false | ok |
| `calculate_aso_opportunities` | Calculate ASO Opportunities | false | false | false | ok |
| `update_aso_recommendation` | Update ASO Recommendation | false | true | false | ok |
| `save_aso_draft` | Save ASO Draft | false | true | false | ok |
| `apply_aso_draft_proposal` | Apply ASO Draft Proposal | false | true | false | ok |
| `approve_aso_baseline` | Approve ASO Baseline | false | true | false | ok |
| `preview_aso_monitoring` | Preview ASO Monitoring | true | false | false | ok |
| `save_aso_monitoring` | Save ASO Monitoring | false | true | false | ok |
| `get_project_plan_history` | Get Project Plan History | true | false | false | ok |
| `get_project_plan_reviews` | Get Project Plan Reviews | true | false | false | ok |
| `get_project_plan_review` | Get Project Plan Review | true | false | false | ok |
| `propose_project_plan_revision` | Propose Project Plan Revision | false | false | false | ok |
| `get_project_plan_action` | Get Project Plan Action | true | false | false | ok |
| `execute_project_plan_step` | Execute Project Plan Step | false | false | true | ok |
| `get_project_context` | Get Project Context | true | false | false | ok |
| `upsert_project_plan` | Upsert Project Plan | false | true | false | ok |
| `update_project_plan_step` | Update Project Plan Step | false | true | false | ok |
| `get_article_evidence` | Get Article Evidence | true | false | false | ok |
| `run_article_operation` | Run Article Operation | false | false | true | ok |
| `get_article_draft` | Get Article Draft | true | false | false | ok |
| `edit_article_draft` | Edit Article Draft | false | true | false | ok |
| `handoff_brief_to_article` | Handoff Brief To Article | false | false | false | ok |
| `list_cluster_candidates` | List Cluster Candidates | true | false | false | ok |
| `read_cluster_workspace` | Read Cluster Workspace | true | false | false | ok |
| `list_cluster_proposals` | List Cluster Proposals | true | false | false | ok |
| `read_cluster_proposal` | Read Cluster Proposal | true | false | false | ok |
| `start_cluster_proposal` | Start Cluster Proposal | false | false | true | ok |
| `apply_cluster_proposal` | Apply Cluster Proposal | false | true | false | ok |
| `read_seed_cluster_proposal` | Read Seed Cluster Proposal | true | false | false | ok |
| `apply_seed_cluster_proposal` | Apply Seed Cluster Proposal | false | true | false | ok |
| `bulk_assign_cluster_keywords` | Bulk Assign Cluster Keywords | false | true | false | ok |
| `recalculate_cluster_coverage` | Recalculate Cluster Coverage | false | true | false | ok |
| `generate_cluster_briefs` | Generate Cluster Briefs | false | false | true | ok |
| `technical_audit_start` | Start Technical Audit | false | false | true | ok |
| `technical_performance_retry` | Retry PageSpeed Check | false | false | true | ok |
| `technical_audit_list` | List Technical Audits | true | false | false | ok |
| `technical_audit_get` | Get Technical Audit | true | false | false | ok |
| `technical_audit_compare` | Compare Technical Audits | true | false | false | ok |
| `technical_finding_decide` | Decide Technical Finding | false | true | false | ok |
| `technical_crawl_pages` | List Crawled Pages | true | false | false | ok |
| `technical_crawl_links` | List Crawled Links | true | false | false | ok |
| `technical_page_content` | Get Crawled Page Content | true | false | false | ok |
| `save_research_keywords` | Save Research Keywords | false | false | false | ok |
| `list_keyword_lists` | List Keyword Lists | true | false | false | ok |
| `get_keyword_list` | Get Keyword List | true | false | false | ok |
| `create_keyword_list` | Create Keyword List | false | false | false | ok |
| `add_keywords_to_list` | Add Keywords To List | false | false | false | ok |
| `update_keyword_list` | Update Keyword List | false | true | false | ok |
| `remove_keywords_from_list` | Remove Keywords From List | false | true | false | ok |
| `get_rank_monitoring_summary` | Get Rank Monitoring Summary | true | false | false | ok |
| `list_rank_competitors` | List Rank Competitors | true | false | false | ok |
| `list_keyword_tracking` | List Keyword Tracking | true | false | false | ok |
| `save_keyword_tracking` | Save Keyword Tracking | false | true | false | ok |
| `estimate_rank_snapshot` | Estimate Rank Snapshot | true | false | false | ok |
| `preview_rank_snapshot` | Preview Rank Snapshot | true | false | false | ok |
| `run_rank_snapshot` | Run Rank Snapshot | false | false | true | ok |
| `rank_snapshot_status` | Get Rank Snapshot Status | true | false | false | ok |
| `resume_rank_snapshot` | Resume Rank Snapshot | false | false | true | ok |
| `cancel_rank_snapshot` | Cancel Rank Snapshot | false | true | false | ok |
| `preview_rank_retry` | Preview Rank Retry | true | false | false | ok |
| `retry_rank_snapshot` | Retry Rank Snapshot | false | false | false | ok |
| `get_rank_tracking_schedule` | Get Rank Tracking Schedule | true | false | false | ok |
| `update_rank_tracking_schedule` | Update Rank Tracking Schedule | false | true | false | ok |
| `list_rank_snapshots` | List Rank Snapshots | true | false | false | ok |
| `list_rank_occurrences` | List Rank Occurrences | true | false | false | ok |
| `list_rank_task_outcomes` | List Rank Task Outcomes | true | false | false | ok |
| `list_rank_history` | List Rank History | true | false | false | ok |
| `start_opportunity_scan` | Start Opportunity Scan | false | false | true | ok |
| `list_scout_opportunities` | List Scout Opportunities | true | false | false | ok |
| `read_scout_opportunity` | Read Scout Opportunity | true | false | false | ok |
| `list_opportunity_scan_history` | List Opportunity Scan History | true | false | false | ok |
| `read_opportunity_scan_status` | Read Opportunity Scan Status | true | false | false | ok |
| `read_ai_visibility_prompts` | Read AI Visibility Prompts | true | false | false | ok |
| `create_ai_visibility_prompt` | Create AI Visibility Prompt | false | false | false | ok |
| `update_ai_visibility_prompt` | Update AI Visibility Prompt | false | true | false | ok |
| `delete_ai_visibility_prompt` | Delete AI Visibility Prompt | false | true | false | ok |
| `read_ai_visibility_settings` | Read AI Visibility Settings | true | false | false | ok |
| `update_ai_visibility_settings` | Update AI Visibility Settings | false | true | false | ok |
| `estimate_ai_visibility_run` | Estimate AI Visibility Run | true | false | false | ok |
| `start_ai_visibility_run` | Start AI Visibility Run | false | false | true | ok |
| `estimate_failed_ai_visibility_answers` | Estimate Failed AI Visibility Answers | true | false | false | ok |
| `retry_failed_ai_visibility_answers` | Retry Failed AI Visibility Answers | false | false | true | ok |
| `read_ai_visibility_run` | Read AI Visibility Run | true | false | false | ok |
| `read_ai_visibility_evidence` | Read AI Visibility Evidence | true | false | false | ok |
| `read_ai_visibility_overview` | Read AI Visibility Overview | true | false | false | ok |
| `read_ai_visibility_quota` | Read AI Visibility Quota | true | false | false | ok |
| `start_backlink_sync` | Start Backlink Sync | false | false | true | ok |
| `list_backlink_profiles` | List Backlink Profiles | true | false | false | ok |
| `list_backlink_sync_history` | List Backlink Sync History | true | false | false | ok |
| `list_referring_domains` | List Referring Domains | true | false | false | ok |
| `list_link_gap_candidates` | List Link Gap Candidates | true | false | false | ok |
| `list_link_prospects` | List Link Prospects | true | false | false | ok |
| `start_link_gap_discovery` | Start Link Gap Discovery | false | false | true | ok |
| `start_link_prospect_verification` | Start Link Prospect Verification | false | false | true | ok |
| `approve_link_gap_candidate` | Approve Link Gap Candidate | false | true | false | ok |
| `traffic_sync_start` | Start Traffic Sync | false | false | true | ok |
| `traffic_sync_ensure` | Refresh Traffic Data If Stale | false | false | true | ok |
| `traffic_sync_status` | Get Traffic Sync Status | true | false | false | ok |
| `traffic_reports_list` | List Traffic Reports | true | false | false | ok |
| `traffic_report_history` | Get Traffic Report History | true | false | false | ok |
| `traffic_report_page` | Get Traffic Report Page | true | false | false | ok |
| `strategy_narrative_get` | Get Report Narrative | true | false | false | ok |
| `strategy_narrative_generate` | Generate Report Narrative | false | false | true | ok |
| `strategy_decision_report_generate` | Generate Decision Report | false | false | true | ok |
| `strategy_report_artifact_generate` | Generate Report Artifact | false | false | false | ok |
| `strategy_report_artifact_get` | Get Report Artifact | true | false | false | ok |
| `guided_tasks_list` | List Guided Tasks | true | false | false | ok |
| `guided_task_get` | Get Guided Task | true | false | false | ok |
| `guided_task_status_update` | Update Guided Task Status | false | true | false | ok |
| `guided_task_verify` | Verify Guided Task | false | false | false | ok |
| `get_local_seo_strength` | Get Local SEO Strength | true | false | false | ok |
| `get_local_business_profile` | Get Local Business Profile | true | false | false | ok |
| `save_local_business_profile` | Save Local Business Profile | false | true | false | ok |
| `get_local_rank_profile` | Get Local Rank Profile | true | false | false | ok |
| `save_local_rank_profile` | Save Local Rank Profile | false | true | false | ok |
| `list_local_citations` | List Local Citations | true | false | false | ok |
| `create_local_citation` | Create Local Citation | false | false | false | ok |
| `update_local_citation` | Update Local Citation | false | true | false | ok |
| `get_local_citation` | Get Local Citation | true | false | false | ok |
| `record_manual_citation_audit` | Record Manual Citation Audit | false | false | false | ok |
| `get_local_citation_health` | Get Local Citation Health | true | false | false | ok |
| `preview_local_geo_grid` | Preview Local Geo Grid | true | false | false | ok |
| `run_local_geo_grid` | Run Local Geo Grid | false | false | true | ok |
| `search_local_places` | Search Local Places | false | false | true | ok |
| `preview_local_geo_grid_v2` | Preview Local Geo Grid (V2) | false | false | false | ok |
| `run_local_geo_grid_v2` | Run Local Geo Grid (V2) | false | false | true | ok |
| `get_local_geo_grid` | Get Local Geo Grid | true | false | false | ok |
| `list_local_geo_grids` | List Local Geo Grids | true | false | false | ok |
| `resume_local_geo_grid` | Resume Local Geo Grid | false | false | false | ok |
| `cancel_local_geo_grid` | Cancel Local Geo Grid | false | true | false | ok |
| `get_local_geo_grid_schedule` | Get Local Geo Grid Schedule | true | false | false | ok |
| `update_local_geo_grid_schedule` | Update Local Geo Grid Schedule | false | true | false | ok |
| `list_watched_local_profiles` | List Watched Local Profiles | true | false | false | ok |
| `create_watched_local_profile` | Create Watched Local Profile | false | false | false | ok |
| `get_watched_local_profile` | Get Watched Local Profile | true | false | false | ok |
| `update_watched_local_profile` | Update Watched Local Profile | false | true | false | ok |
| `delete_watched_local_profile` | Delete Watched Local Profile | false | true | false | ok |
| `refresh_watched_local_profile` | Refresh Watched Local Profile | false | false | true | ok |
| `list_watched_local_snapshots` | List Watched Local Snapshots | true | false | false | ok |
| `get_local_gbp_profile` | Get Local GBP Profile | true | false | true | ok |
| `get_local_gbp_reviews` | Get Local GBP Reviews | true | false | true | ok |
| `get_local_gbp_posts` | Get Local GBP Posts | true | false | true | ok |
| `get_local_gbp_performance` | Get Local GBP Performance | true | false | true | ok |
| `get_local_gbp_search_keywords` | Get Local GBP Search Keywords | true | false | true | ok |
| `list_publishing_connections` | List Publishing Connections | true | false | false | ok |
| `list_publications` | List Publications | true | false | false | ok |
| `publish_article` | Publish Article | false | false | true | ok |
| `update_publication` | Update Publication | false | true | true | ok |
| `unpublish_article` | Unpublish Article | false | true | true | ok |
| `reconcile_publication` | Reconcile Publication | false | true | true | ok |
| `list_content_calendar` | List Content Calendar | true | false | false | ok |
| `get_content_calendar_item` | Get Content Calendar Item | true | false | false | ok |
| `reschedule_calendar_item` | Reschedule Calendar Item | false | true | false | ok |
| `handoff_article_to_calendar` | Handoff Article To Calendar | false | false | false | ok |
| `update_editorial_metadata` | Update Editorial Metadata | false | true | false | ok |
| `get_content_calendar_schedule` | Get Content Calendar Schedule | true | false | false | ok |
| `update_content_calendar_schedule` | Update Content Calendar Schedule | false | true | false | ok |
| `autopilot_settings_get` | Get Autopilot Settings | true | false | false | ok |
| `autopilot_settings_update` | Update Autopilot Settings | false | true | false | ok |
| `autopilot_pause` | Pause Autopilot | false | true | false | ok |
| `autopilot_steering_get` | Get Autopilot Steering | true | false | false | ok |
| `autopilot_steering_update` | Update Autopilot Steering | false | true | false | ok |
| `autopilot_memory_get` | Get Autopilot Memory | true | false | false | ok |
| `autopilot_runs_list` | List Autopilot Runs | true | false | false | ok |
| `autopilot_run_start` | Start Autopilot Run | false | false | true | ok |
| `autopilot_run_get` | Get Autopilot Run | true | false | false | ok |
| `autopilot_run_cancel` | Cancel Autopilot Run | false | true | false | ok |
| `autopilot_plan_get` | Get Autopilot Plan | true | false | false | ok |
| `autopilot_approvals_list` | List Autopilot Approvals | true | false | false | ok |
| `autopilot_approval_apply` | Apply Autopilot Approval | false | true | false | ok |
| `autopilot_approval_dismiss` | Dismiss Autopilot Approval | false | true | false | ok |
| `get_aso_project_profile` | Get ASO Project Profile | true | false | false | ok |
| `get_aso_store_listings` | Get ASO Store Listings | true | false | false | ok |
| `get_aso_snapshots` | Get ASO Snapshots | true | false | false | ok |
| `get_aso_keywords` | Get ASO Keywords | true | false | false | ok |
| `get_aso_competitors` | Get ASO Competitors | true | false | false | ok |
| `get_aso_drafts` | Get ASO Drafts | true | false | false | ok |
| `get_aso_baselines` | Get ASO Baselines | true | false | false | ok |
| `get_aso_audits` | Get ASO Audits | true | false | false | ok |
| `get_aso_recommendations` | Get ASO Recommendations | true | false | false | ok |
| `get_aso_observations` | Get ASO Observations | true | false | false | ok |
| `get_site_overview` | Get Site Overview | true | false | false | ok |
| `get_topic_clusters` | Get Topic Clusters | true | false | false | ok |
| `query_pages` | Query Crawled Pages | true | false | false | ok |
| `get_audit_issues` | Get Audit Issues | true | false | false | ok |
| `get_competitors` | Get Competitors | true | false | false | ok |
| `get_competitor_analysis` | Get Competitor Analysis | true | false | false | ok |
| `run_competitor_analysis` | Run Competitor Analysis | false | false | true | ok |
| `run_keyword_research` | Run Keyword Research | false | false | true | ok |
| `get_keyword_research` | Get Keyword Research | true | false | false | ok |
| `get_job_status` | Get Job Status | true | false | false | ok |
| `get_job_result` | Get Job Result | true | false | false | ok |
| `get_job_result_row` | Get Job Result Row | true | false | false | ok |
| `cancel_job` | Cancel Job | false | true | false | ok |
| `get_quota` | Get Quota | true | false | false | ok |
| `estimate_keyword_research` | Estimate Keyword Research | true | false | false | ok |
| `get_capabilities` | Get Capabilities | true | false | false | ok |
| `get_keywords` | Get Keywords | true | false | false | ok |
| `get_backlinks` | Get Backlinks | true | false | false | ok |
| `get_gsc_performance` | Get GSC Performance | true | false | false | ok |
| `get_ga4_metrics` | Get GA4 Metrics | true | false | false | ok |
| `get_content_items` | Get Content Items | true | false | false | ok |
| `get_rank_history` | Get Rank History | true | false | false | ok |
| `get_page_links` | Get Page Links | true | false | false | ok |
| `search_page_content` | Search Page Content | true | false | false | ok |
| `rag_search` | Semantic Page Search | true | false | false | ok |
| `create_content_brief` | Create Content Brief | false | false | false | ok |
| `create_content_item` | Create Content Item | false | false | false | ok |
| `create_seo_task` | Create SEO Task | false | false | false | ok |
| `list_projects` | List Projects | true | false | false | ok |
