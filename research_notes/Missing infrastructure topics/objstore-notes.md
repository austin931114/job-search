# objstore: notes for the lead

Section: "Object storage outside AWS: S3-compatible services and MinIO" (`drafts/objstore.json`, final build 18:23). 5 questions, 8 terms, 2 exercises, quick review 663 words, deep dive 1794 words, 14 minutes.

## Validator

- The draft printed OK twice before the subject was merged (at about 18:19 and 18:21).
- Since 18:22 the validator prints one problem, `subject id objstore exists`, because `site/data/subjects.js` now holds the `objstore` subject from the merge. A copy of the final draft with `subject.fit` set to `objstore` prints OK (copy at `/private/tmp/claude-501/s/355289222734/scratchpad/build/vcheck/objstore.json`). `distsql.json` shows the same thing, for the same reason.

## Please re-merge: changes after the merged build

The site's gaps-infra files hold the build from about 18:21. The final draft changes these lines:

1. `short`: "since early 2025" is now "since their releases of December 2024 and January 2025" (AWS: SDK versions from before December 2024 do not send them; boto3 1.36.0 came in January 2025).
2. Point "Newer headers": the same date fix.
3. Part "MinIO on premises": "The 2025 and 2026 changes matter" is now "Recent changes matter". MinIO's own pages give no date for the source-only change; only the archive date (April 25, 2026) is confirmed.
4. Table "Other S3-compatible services", Wasabi row: "Says it is" is now "Calls itself" 100% bit-compatible (Wasabi's own claim).
5. Question gi-objstore-01: "Every call fails with an authorization error" is now "Every call is refused". Backblaze does not document the error that a master key gets.
6. Term `s3-addressing-style`, field `more`: "stores without wildcard DNS" is now "a store whose DNS does not resolve bucket names as host names".
7. Card `backblaze-solutions-engineer.md`, field `covers`: now names Cloud cost: allocation, commitments and egress as well as Cloud, data centers and chips.

## Sources opened (all read 2026-12-23)

Backblaze:
- https://www.backblaze.com/apidocs/introduction-to-the-s3-compatible-api (updated 11 Dec 2025): endpoint form, one region per account, master key refused, v4 signatures only, XML 4xx errors, versioned by default, HTTPS only, no SSE-KMS, objects inherit the bucket ACL (403 otherwise), no IAM roles, tagging or website configuration.
- https://www.backblaze.com/docs/cloud-storage-s3-compatible-api (updated 10 Dec 2025): no object-level ACLs, presigned URLs, x-amz-tagging rejected on Put Object and Copy Object, no browser POST uploads.
- https://www.backblaze.com/docs/cloud-storage-call-the-s3-compatible-api (updated 28 Jun 2023): both URL styles, HTTPS only.
- https://www.backblaze.com/docs/cloud-storage-s3-compatible-app-keys (updated 11 Dec 2025): key ID and key map to access key ID and secret; a bucket-restricted key needs `listAllBucketNames` "for compatibility with SDKs and integrations".
- https://www.backblaze.com/docs/cloud-storage-use-the-aws-cli-with-backblaze-b2 (updated 15 Jul 2026): `aws configure --profile b2`, the `services` section, `--endpoint-url`, presign.
- https://www.backblaze.com/apidocs/s3-put-lifecycle-configuration (updated 11 Dec 2025): supported rules; refused features return 400 with code `NotSupported`; versioning-enabled buckets only; `x-amz-sdk-checksum-algorithm` values.
- https://www.backblaze.com/blog/lifecycle-rules-now-supported-through-s3-compatible-apis/ (December 12, 2025).
- https://www.backblaze.com/docs/cloud-storage-enable-object-lock-with-the-s3-compatible-api (updated 28 Jun 2023): modes, legal hold, `x-amz-bucket-object-lock-token`.
- SDK guides for Python, Go and .NET (updated 25 Jul 2025), JavaScript v3 (18 Feb 2026), Ruby, Java v2 and PHP: region from the endpoint, boto3 1.28.0 for config-file endpoints, no checksum caveat.

AWS:
- https://docs.aws.amazon.com/sdkref/latest/guide/feature-dataintegrity.html: default checksums, settings, default algorithm per SDK, versions before December 2024.
- https://github.com/boto/boto3/issues/4392 (opened January 16, 2025): boto3 1.36.0, `when_required`, the warning about third-party services.
- https://docs.aws.amazon.com/sdkref/latest/guide/feature-ss-endpoints.html and the identifiers table: `AWS_ENDPOINT_URL_S3`, the `services` section, code and command line win.
- https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-endpoints.html and https://docs.aws.amazon.com/cli/latest/topic/s3-config.html: `--endpoint-url`, `multipart_threshold`, `addressing_style`.
- https://docs.aws.amazon.com/boto3/latest/guide/configuration.html: `addressing_style` auto "(Default) Attempts to use virtual, but falls back to path if necessary"; SigV2 deprecated; checksum settings.
- https://botocore.amazonaws.com/v1/documentation/api/latest/reference/config.html, https://docs.aws.amazon.com/boto3/latest/reference/core/session.html, https://docs.aws.amazon.com/boto3/latest/guide/error-handling.html, https://docs.aws.amazon.com/boto3/latest/reference/services/s3/client/put_object.html, https://docs.aws.amazon.com/AmazonS3/latest/API/API_PutObject.html (`Tagging` is sent as `x-amz-tagging`).
- https://docs.aws.amazon.com/AmazonS3/latest/userguide/VirtualHosting.html: both styles in all Regions; wildcard certificates and dots.
- https://docs.aws.amazon.com/AmazonS3/latest/developerguide/sigv4-auth-using-authorization-header.md (Markdown copy of the page): credential scope, `x-amz-content-sha256` values, SigV4A.
- https://docs.aws.amazon.com/AmazonS3/latest/userguide/Versioning.html: off by default.
- https://docs.aws.amazon.com/AmazonS3/latest/userguide/serv-side-encryption.html: SSE-S3 by default; SSE-KMS, DSSE-KMS, SSE-C; since April 2026 SSE-C is turned off for new writes on new buckets (new for the table).
- https://aws.amazon.com/s3/pricing/: what S3 bills; 100 GB a month out to the internet free.

Others:
- https://developers.cloudflare.com/r2/api/s3/api/ (modified 2026-11-10) and https://developers.cloudflare.com/r2/pricing/ (modified 2026-12-15).
- https://docs.wasabi.com/docs/since-wasabi-is-100-bit-compatible-with-amazon-s3-can-i-use-my-existing-s3-compatible-application-without-making-any-changes-to-my-application-with-wasabi (updated 2025-12-09) and https://docs.wasabi.com/docs/service-urls-for-wasabis-storage-regions (updated 2026-12-18).
- https://docs.cloud.google.com/storage/docs/interoperability (no date shown).
- https://docs.ceph.com/en/latest/radosgw/s3/
- https://github.com/minio/minio (README and the archive banner, April 25, 2026).
- https://docs.min.io/aistor/operations/core-concepts/erasure-coding/ : the old community URL now redirects to these AIStor docs, so the text says "MinIO's AIStor docs". The parity table (16 drives, EC:4 default, 0.750) and "Production deployments must use a parity of EC:3 or higher" are from it.

## What the site already had (not repeated)

- `hosting`: Amazon S3 itself, presigned URLs, multipart uploads, CORS; terms `presigned-url`, `multipart-upload`, `etag`, `s3-lifecycle-rule`.
- `ind-dc`: a whole B2 bill. `cloud-cost` (merged from the cloudcost draft): a B2 against S3 egress bill with prices. This section gives egress in principle only and links both.
- `iam` (AWS keys), `api-fault` (comparing a working and a failing call), `gcp` (Cloud Storage as the match for S3), term `raid`.

## Tiers and evidence

- solutions More: Backblaze Solutions Engineer (#8) posting names B2 as S3-compatible and asks for object storage or S3 API experience. Its card lists, for the principal solutions architect round, what multipart uploads, presigned URLs, lifecycle rules and egress mean for a customer leaving AWS S3 (inferred from the posting).
- data-ai More: FreeWheel Data Engineer 2 (#5) posting names choosing on-premises minIO or AWS S3 by data sensitivity. The index line calls FreeWheel's minIO "low priority"; the owner's rule of 2026-12-23 makes posting-named topics More important, so the draft uses More. Change it if the index wins.
- support Less: no saved support posting names S3-compatible storage, MinIO or object storage (grep of `career-data/jds`).
- Vantage card: a search for "minio" matches only inside "Dominion"; the card's Missing line has nothing on object storage, so no Vantage entry.
- OVHcloud Product Enablement Engineer (#28, job family fde): its card lists Object Storage among the products to learn, but the posting does not name it and I did not check OVHcloud's own Object Storage pages, so the draft adds no fde sheet or card entry.

## Left out, or could not confirm

- The exact error text B2 returned for the new checksum headers in early 2025: only third-party reports have it. No Backblaze page says when B2 began to accept them. Third-party snippets say an older version of Backblaze's Go guide advised an older SDK; the current guide (25 Jul 2025) has no such advice, and older versions could not be checked (web.archive.org did not load).
- MinIO's 2025 console change (admin features leaving the community console): press reports only, not on MinIO's pages.
- Whether MinIO still updates community images on Docker Hub: the README says no more prebuilt community binaries, but does not mention Docker Hub, so the text makes no Docker Hub claim.
- Prices per terabyte for B2, R2 and Wasabi: already in `ind-dc` and `cloud-cost`.
- B2 Native API, event notifications, Cloud Replication, storage in AI pipelines, a throughput test, Teradata.
- `changesToExisting` is empty: nothing on the site conflicts. No site text mentions SSE-C, checksums or custom endpoints.
