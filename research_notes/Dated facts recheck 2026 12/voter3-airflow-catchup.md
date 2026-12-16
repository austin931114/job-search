# Voter 3: Airflow catchup claim (checked 2026-12-16)

Claim: "Turning catchup off is the default. Setting catchup=False on a Dag only states that default explicitly."

Source: https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dag-run.html (page is for Airflow 3.4.1)

Full sentence on the page: "then you will want to turn catchup off, which is the default setting or can be done explicitly by setting catchup=False in the Dag definition, if the default config has been changed for your Airflow environment."

Also: "By default, missed scheduled run times between start_date and "now" are not backfilled when a Dag is activated (Airflow config scheduler.catchup_by_default=False)."

Verdict: first sentence correct. Second sentence overreaches: the supporting quote was cut before "if the default config has been changed for your Airflow environment". The default comes from scheduler.catchup_by_default, which an environment can set to True; then catchup=False on the Dag overrides it rather than restating it. Suggested wording: "Catchup is off by default (scheduler.catchup_by_default=False). Setting catchup=False on a Dag keeps it off even if that config has been changed."
