# django: notes for the lead (2026-12-23)

Draft: `drafts/django.json`. Builder: `drafts/build/build_django.py`, which reads the practice-app files in `drafts/django-demo/`.

Validator: OK at first run (5 questions, 8 terms, 2 exercises, quick review 595, deep dive 1567). You merged it soon after, and since then `validate.js` reports only "subject id django exists". With that id renamed in a throwaway copy, the current file passes: quick review 614 words, deep dive 1567 words. Changed after your merge: `minutes` (12), short first-use explanations (ORM, DRF, broker, leaf nodes) and the two exercise areas ("Django", "Celery"). Please merge once more.

## Sources opened (all read 2026-12-23)

- Django: https://www.djangoproject.com/download/ ; docs 6.1: topics/http/urls, topics/http/middleware, ref/models/querysets, topics/db/queries, faq/models, topics/testing/tools, ref/settings, topics/migrations, ref/django-admin, ref/migration-operations, topics/http/shortcuts
- Django source, branch stable/6.1.x: core/management/base.py, core/management/commands/migrate.py, db/migrations/loader.py, db/models/query.py (error texts)
- Django REST framework: https://www.django-rest-framework.org/ , community/release-notes, api-guide/permissions, routers, serializers, viewsets
- Celery (stable, 5.7): index, django/first-steps-with-django, getting-started/backends-and-brokers, userguide/periodic-tasks, userguide/tasks
- OpenAPI and tools: https://spec.openapis.org/oas/latest.html , https://drf-spectacular.readthedocs.io/en/latest/readme.html , https://pypi.org/project/drf-spectacular/ , https://openapi-ts.dev/introduction
- Postings and cards: jds 101 (Canvas Medical) and 146 (Chooch); report 013 (Navy Federal); cards for Chooch and Canvas Medical. jds for the open software engineer posts (#44, #149, #154, #186) do not name Django.

## What the site already had

- `db-slow` (`db#nplus1`): the N+1 problem with SQLAlchemy and a 501-query example. Linked; this section adds only the Django tools (`select_related`, `prefetch_related`, `connection.queries`, `assertNumQueries`, `explain()`).
- `api` and `coding#apibuild`: a FastAPI service with an ORM, where the site defines ORM. Linked.
- `code-read`, `db-change`, `pipes`, `signin`: reading code, big table changes, jobs that are safe to run twice, tokens. Linked.
- Terms used in `see`: n-plus-1-query (not n-plus-1, which is the data center one), explain, db-index, db-migration, backfill, http-400, rest-api, message-queue, at-least-once, pipe-idempotency, cron, exponential-backoff, content-type.
- No site text on URLconf, middleware in Django, QuerySets, select_related, DRF viewsets, Celery or drf-spectacular.

## What I added

The full section: the request path, reading a traceback, counting queries, a migration command table, a data migration file, DRF (serializers, viewsets, routers, per-user querysets, permissions), Celery (broker, worker, one beat, retries with backoff and jitter, acks_late, idempotent tasks, delay_on_commit), and the OpenAPI contract with drf-spectacular and openapi-typescript. A practice app (the one the Chooch card suggests building): model, serializer, viewset, router, query-count test, Celery app and task. 5 questions; terms urlconf, middleware, queryset, select-related, data-migration, drf-serializer, celery, openapi; exercises on a migration conflict and on two beat schedulers.

## Left out, and why

See `leftOut` in the JSON: the N+1 basics (on `db-slow`), DRF authentication classes, templates, forms, admin and async views, Celery result backends and canvas, and Flask.

## Not confirmed

- Django, DRF, Celery and drf-spectacular are not installed, and I may not install them. The practice app and the data migration were checked for Python syntax only (`py_compile`), not run. The query counts in the example (6 without `select_related`, 1 with it) are reasoned from the docs, not measured: DRF reads the customer ID from the foreign key column, and only `customer.name` needs the join.
- The traceback in question 1 is an original exhibit. The format of its last line was checked with Python 3.14 (a class with module `orders.models` and qualname `Order.DoesNotExist`), and the message text comes from Django's query.py; the frame lines are made up and trimmed.
- The migrate conflict output in exercise 1 is put together from migrate.py and base.py (stable/6.1.x), not from a run.
- drf-spectacular 0.30.0 (PyPI, July 2026) lists Django up to 6.0 and DRF up to 3.17. Support for Django 6.1 and DRF 3.18 was not confirmed, so the section says to check its changelog.
- openapi-typescript's introduction names OpenAPI 3.0 and 3.1; support for 3.2 was not confirmed, so the section says to keep the schema at 3.0 or 3.1.
- Tiers: solutions More (Chooch names all of it); support More (Canvas names Django code reading, and its card lists the request path as missing); data-ai More only because Navy Federal names "Django, or Flask" in a list that report 013 calls a wish list.
