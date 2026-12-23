# Notes for drafts/otel.json (OpenTelemetry by hand, sampling, and observability tools by name)

Written 2026-12-23. Every page below was opened and read on 2026-12-23.

## Status

- `node validate.js drafts/otel.json` printed `OK: 6 questions, 9 terms, 2 exercises, quick review 667 words, deep dive 1988 words.`
- After that, the lead merged this draft into the site (`site/data/subjects.js` now has the subject `otel`, and `site/data/guide/gaps-infra.js` and `site/data/t/gaps-infra.js` hold its text). Since the merge, the validator reports one problem only: `subject id otel exists`. That is the merge itself, not a fault in the draft. The merged text already includes the last fixes (Datadog `@http.response_time:>100` example, the Collector comment "none votes to drop it", the code-read link text).

## Sources opened (all read 2026-12-23)

OpenTelemetry
- https://opentelemetry.io/docs/languages/python/instrumentation/ : TracerProvider, spans, attributes, events, `record_exception`, `Status(StatusCode.ERROR)`; the `OTEL_SEMCONV_STABILITY_OPT_IN` values (`http`, `http/dup`, `database`, `database/dup`, `gen_ai_latest_experimental`) and "If the variable is unset, instrumentations continue to emit the previous experimental conventions by default." No page date.
- https://opentelemetry.io/docs/languages/python/exporters/ : `opentelemetry-exporter-otlp-proto-http` and `-proto-grpc`, `OTLPSpanExporter`, `Resource.create(attributes={SERVICE_NAME: ...})`.
- https://opentelemetry.io/docs/zero-code/python/ : `opentelemetry-distro`, `opentelemetry-bootstrap -a install`, `opentelemetry-instrument` with flags or `OTEL_*` variables.
- https://opentelemetry.io/docs/concepts/instrumentation/ : zero-code shows the edges; code-based is "an essential complement"; "You can use both solutions simultaneously."
- https://opentelemetry.io/docs/concepts/signals/traces/ : span kinds, status (Unset, Error, Ok), events, attributes.
- https://opentelemetry.io/docs/concepts/context-propagation/ and https://opentelemetry.io/docs/languages/python/propagation/ : W3C Trace Context by default; `TraceContextTextMapPropagator().inject(...)` and `.extract(carrier=...)`; framework instrumentations propagate for you.
- https://opentelemetry-python-contrib.readthedocs.io/en/latest/instrumentation/requests/requests.html : the requests instrumentation injects propagation headers after the request hook.
- https://opentelemetry.io/docs/concepts/sampling/ : head versus tail, combining them.
- https://opentelemetry-python.readthedocs.io/en/latest/sdk/trace.sampling.html : `TraceIdRatioBased`, `ParentBased(root=...)`, sampler names, default `parentbased_always_on`.
- https://opentelemetry-python.readthedocs.io/en/latest/sdk/trace.html : TracerProvider signature, `force_flush`.
- https://opentelemetry-python.readthedocs.io/en/latest/api/trace.html : `start_as_current_span(..., record_exception=True, set_status_on_exception=True, ...)`, SpanKind values.
- https://opentelemetry.io/docs/specs/otel/configuration/sdk-environment-variables/ : `OTEL_TRACES_SAMPLER`, `OTEL_TRACES_SAMPLER_ARG`, `OTEL_SERVICE_NAME`, `OTEL_PROPAGATORS` default `tracecontext,baggage`.
- https://opentelemetry.io/docs/specs/semconv/resource/service/ : `service.name` required; fallback `unknown_service:` plus the executable name.
- https://www.w3.org/TR/trace-context/ : W3C Recommendation, 23 November 2021; `traceparent` fields and the sampled flag.
- https://opentelemetry.io/docs/specs/semconv/http/http-spans/ : stable HTTP span conventions; status rules for 1xx to 3xx, 4xx (server unset, client Error) and 5xx; span names `{method} {target}`, never the raw path.
- https://opentelemetry.io/docs/specs/semconv/general/naming/ : reverse domain or application prefix for custom attributes; `otel.` reserved.
- https://opentelemetry.io/docs/specs/semconv/non-normative/http-migration/ : old to new names, stable since v1.23.1.
- https://raw.githubusercontent.com/open-telemetry/opentelemetry-python/main/opentelemetry-semantic-conventions/src/opentelemetry/semconv/attributes/http_attributes.py : constant names and values.
- https://pypi.org/project/opentelemetry-sdk/ : 1.46.2, released 2026-12-17, Python 3.10 or newer. https://pypi.org/project/opentelemetry-semantic-conventions/ : 0.67b2, 2026-12-17, pre-release.
- https://opentelemetry.io/docs/specs/otel/trace/tracestate-probability-sampling/ : the `th` threshold, adjusted count = 1/probability; status Development.
- https://github.com/open-telemetry/opentelemetry-collector-contrib/blob/main/processor/tailsamplingprocessor/README.md : beta; `decision_wait` default 30s, `num_traces` default 50000; the example policies used verbatim; all spans of a trace on one instance; load balancing exporter layer.

Honeycomb
- https://docs.honeycomb.io/manage-data-volume/sample/honeycomb-refinery/ : tail-based sampling proxy, whole traces, the four samplers, Refinery 3.0; "Handles both OpenTelemetry trace and log data signals."
- https://github.com/honeycombio/refinery/releases : v3.5.1 on 2026-11-23 (v3.5.0 on 2026-11-17).
- https://docs.honeycomb.io/manage-data-volume/sample/ and https://docs.honeycomb.io/manage-data-volume/sample/honeycomb-refinery/sampling-methods/ : dynamic keys, new keys at rate 1, high-cardinality warning (`k8s.pod.id`), EMA sampler, rule order, Scope, throughput sampler and `UseClusterSize`.
- https://github.com/honeycombio/refinery/blob/main/rules.md (generated 2026-12-18) and https://raw.githubusercontent.com/honeycombio/refinery/main/rules_complete.yaml : rule fields, operators, `Fields`, `Datatype`; no match means sample rate 1.
- https://docs.honeycomb.io/manage-data-volume/sample/sampled-data-in-honeycomb/ : `SampleRate` weighting; COUNT_DISTINCT not corrected; Refinery sets it "automatically for its dynamic samplers".
- https://docs.honeycomb.io/send-data/python/opentelemetry-sdk/ : with `TraceIdRatioBased` 1/N, add the resource attribute `SampleRate=N` (a positive integer).
- https://docs.honeycomb.io/investigate/analyze/identify-outliers/ (BubbleUp), https://docs.honeycomb.io/investigate/query/build.md (query clauses), https://docs.honeycomb.io/notify/slos.md, https://docs.honeycomb.io/notify/slos/create/sli.md, https://docs.honeycomb.io/notify/slos/monitor.md (SLIs, burn alerts), https://docs.honeycomb.io/notify/triggers.md, https://docs.honeycomb.io/investigate/observe/boards.md, https://docs.honeycomb.io/get-started/honeycomb/resource-structure.md.

Datadog
- https://docs.datadoghq.com/logs/explorer/search_syntax/ , https://docs.datadoghq.com/logs/explorer/facets/ , https://docs.datadoghq.com/logs/log_configuration/pipelines/ , https://docs.datadoghq.com/logs/log_configuration/processors/ , https://docs.datadoghq.com/dashboards/ , https://docs.datadoghq.com/dashboards/template_variables/ , https://docs.datadoghq.com/opentelemetry/

Dynatrace
- https://docs.dynatrace.com/docs/ingest-from/dynatrace-oneagent (dated 2026-04-13): one OneAgent per host, discovers processes.
- https://docs.dynatrace.com/latest/observe/logs/logs-on-grail-examples.md (2024-05-28, restructured 2025-10-15): the log DQL query used.
- https://docs.dynatrace.com/latest/observe/distributed-tracing/concepts.md (2026-10-08, changed 2026-11-19): traces, spans, W3C trace context, use OpenTelemetry with OneAgent.
- https://docs.dynatrace.com/latest/observe/distributed-tracing/use-cases/advanced-tracing-analytics.md : the span DQL query used.
- https://docs.dynatrace.com/latest/intelligence/root-cause-analysis-concepts.md (2026-01-28, changelog 2026-12-10): Davis events with one root cause become one problem; Smartscape dependency data.
- https://www.dynatrace.com/news/press-release/dynatrace-intelligence-redefines-observability/ (2026-01-28): Dynatrace Intelligence launched.

Repository files read: `AGENTS.md`; cards for Honeycomb (#9), Nash (#85), Navy Federal Platform Engineer (#40, closed), TherapyNotes (#91), Alarm.com DevOps (#110), Verisign (#39), Inovalon (#75), Databento (#161), Spreedly (#56), Vultr FDE (#100), Appian (#154); report 009; postings in `career-data/jds/` for 039, 040, 075, 085, 091, 100, 110, 154, 161.

## What the site already had

- `monitoring`: metrics, logs and traces; one line on head versus tail sampling ("The failed request has no trace"); SLOs, burn rates; the Datadog Agent, unified service tagging, DogStatsD; New Relic and Splunk agents; the what-changed note (OpenTelemetry signals stable, Collector batch processor deprecation). Deeper: `dev-sre`, `sol-obs` (Sumo Logic, Collector receivers, processors and exporters, OTLP ports).
- `watch`: X-Ray, and that new code should use OpenTelemetry.
- Terms: `trace`, `opentelemetry`, `otel-collector`, `otlp`, `trace-sampling` (owns the spellings "tail sampling" and "head sampling"), `datadog-agent`, `unified-service-tagging`, `agent-tracing`, `structured-log`, `prometheus`.
- Questions `obs-01` to `obs-16` and `sre-01` to `sre-14`; `sre-10` is the head versus tail question.

## What this draft adds

Manual instrumentation in Python (verified API), zero-code commands, propagation by hand with the `traceparent` format, stable HTTP names and the Python opt-in variable, head sampler settings, Collector tail sampling, Refinery rules and samplers, SampleRate weighting, Honeycomb's product (datasets, queries, BubbleUp, SLOs, triggers, boards), Datadog log search, facets, pipelines and dashboards, Dynatrace OneAgent, problems and DQL. 6 questions, 9 terms, 2 exercises.

## Left out, and not confirmed

- Dynatrace PurePath: only a search summary used the name; the current distributed tracing pages read do not, so it is not taught.
- Whether Davis AI was renamed: the root cause page uses "Dynatrace Intelligence" terminology since 2026-01-28 but still speaks of Davis events, and the press release does not mention Davis. The draft says only that the AI is sold as Dynatrace Intelligence since 2026-01-28.
- Refinery's listen ports and OTLP paths: not on the pages read, so the example sends to a local Collector on 4318 that forwards to Refinery.
- Whether the Collector's tail sampling processor writes a sample rate Honeycomb can use: not stated in its README (it has a `tailsampling.policy` attribute behind a feature gate and an alpha `th` rewrite), so the draft does not claim it.
- `opentelemetry.io/docs/languages/python/sampling/` returned 404; the readthedocs sampling page and the specification's environment variable page were used instead.
- The OpenTelemetry Python instrumentation page still shows the old `SpanAttributes.HTTP_METHOD` example; that is OpenTelemetry's page, not the site, so it is not a change for the site.
- `changesToExisting` is empty: nothing on the site was found wrong.
