# Search notes: MCP sampling (item 7) and Airflow 3 defaults (item 8), checked 2026-12-16

## Item 7: MCP sampling deprecated as of 2026-07-28 (llm-13, glossary mcp)
Verdict: correct.
- Spec changelog https://modelcontextprotocol.io/specification/2026-07-28/changelog, Deprecated item 1:
  "Deprecate the Roots, Sampling, and Logging features (SEP-2577)." They stay functional during a minimum
  twelve-month window; suggested migration for Sampling is to call LLM provider APIs directly.
- Release post https://blog.modelcontextprotocol.io/posts/2026-07-28/ confirms the version is final, not an RC.
- Note: Logging is also deprecated (the site mentions only sampling and roots). The same revision removes ping,
  logging/setLevel and notifications/roots/list_changed, and replaces server-initiated sampling/createMessage
  with the Multi Round-Trip Requests pattern (SEP-2322).

## Item 8: Airflow 3 scheduling defaults (pipe-04, airflow-catchup, dai-pipe)
Verdict: correct.
- Upgrade guide https://airflow.apache.org/docs/apache-airflow/stable/installation/upgrading_to_airflow3.html (docs 3.4.1):
  "The catchup_by_default Dag parameter is now False by default." and create_cron_data_intervals is now False,
  so a bare cron string uses CronTriggerTimetable.
- DAG run docs https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dag-run.html: with catchup off the
  scheduler does not create runs for every tick since start_date; it creates one run for the most recent tick.
  start_date "marks the earliest trigger time (run_after) the scheduler will create."
- So "new DAG with start_date 2026-01-01 deployed on 2026-12-16 gets one run, not about 350" holds.
