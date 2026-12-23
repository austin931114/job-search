# k8s-self: notes for the lead (gaps-infra, 2026-12-23)

Draft: `drafts/k8s-self.json`. Validator before the lead merged it: `OK: 5 questions, 8 terms, 1 exercises, quick review 645 words, deep dive 1791 words.` It now also prints `subject id k8s-self exists`, only because the subject is already in `site/data/subjects.js` (merged with ids renamed `ginf-...`).

## Sources opened (all read 2026-12-23)

RKE2 (pages say "Last updated on Dec 21, 2026"):
- https://docs.rke2.io/ (what RKE2 is, containerd, static pods)
- https://docs.rke2.io/install/quickstart, https://docs.rke2.io/install/configuration, https://docs.rke2.io/install/ha
- https://docs.rke2.io/cluster_access (kubeconfig, replace 127.0.0.1)
- https://docs.rke2.io/datastore/backup_restore (schedule, retention, `rke2 etcd-snapshot save|delete|prune|list`, `kubectl get etcdsnapshotfile`, restore steps for one and three servers, the reset message, token warning, snapshot security note; the snapshot folder `/var/lib/rancher/rke2/server/db/snapshots/` comes from the page's own example output)
- https://docs.rke2.io/upgrades/manual, https://docs.rke2.io/upgrades/automated
- https://docs.rke2.io/reference/logging, https://docs.rke2.io/security/certificates, https://docs.rke2.io/networking/basic_network_options, https://docs.rke2.io/architecture
- https://docs.rke2.io/release-notes/v1.37.X and https://update.rke2.io/v1-release/channels/stable (v1.37.4+rke2r1, Dec 17, 2026)
- https://www.suse.com/lifecycle/ (RKE2 1.35 end of maintenance 28 Dec 2026)

Rancher:
- https://ranchermanager.docs.rancher.com/v2.16/rancher-manager (what Rancher does)
- https://documentation.suse.com/cloudnative/rancher-manager/v2.16/en/about-rancher/architecture/communicating-with-downstream-clusters.html (`rancher-system-agent`)
- https://ranchermanager.docs.rancher.com/getting-started/installation-and-upgrade/upgrade-and-roll-back-kubernetes (back up before upgrading)
- https://documentation.suse.com/cloudnative/rancher-manager/v2.16/en/cluster-admin/backups-and-restore/restore.html (the restore types)

AKS (learn.microsoft.com, dates as shown on each page):
- support-policies (2026-10-20), supported-kubernetes-versions (2026-10-21), free-standard-pricing-tiers (2026-10-20), auto-upgrade-cluster (2026-11-18), auto-upgrade-node-os-image (2026-11-18), certificate-rotation (2026-10-13), core-aks-concepts (2026-10-20), upgrade-options (2026-10-10), concepts-network-cni-overview (2026-07-31), and Azure Backup's azure-kubernetes-service-backup-overview (2026-03-17).

Kubernetes and controllers:
- https://kubernetes.io/docs/concepts/architecture/controller/, .../extend-kubernetes/api-extension/custom-resources/, .../extend-kubernetes/operator/, https://kubernetes.io/docs/tasks/debug/debug-cluster/
- https://kubernetes.io/docs/reference/kubectl/generated/kubectl_cluster-info/kubectl_cluster-info_dump/
- https://kubernetes.io/releases/ (1.38.0 on 2026-12-16)
- https://pkg.go.dev/sigs.k8s.io/controller-runtime/pkg/reconcile (v0.25.3, Nov 15, 2026)
- https://book.kubebuilder.io/quick-start, https://book.kubebuilder.io/reference/good-practices, https://book.kubebuilder.io/cronjob-tutorial/controller-overview

Crossplane:
- https://docs.crossplane.io/latest/whats-crossplane/, .../whats-new/, .../composition/composite-resource-definitions/, .../composition/compositions/ (docs v2.5, "Latest")
- https://github.com/crossplane/crossplane/releases (v2.5.0)

Support bundles:
- https://circleci.com/docs/server-admin/latest/operator/troubleshooting-and-support/ (server 4.10, last updated 2026-09-28)
- https://support.circleci.com/en/articles/15091415-server-circleci-server-diagnostic-guide-collecting-critical-information (dated May 14, 2026)
- CircleCI's spec: https://raw.githubusercontent.com/CircleCI-Public/server-scripts/main/support/support-bundle.yaml
- Troubleshoot docs on GitHub (troubleshoot.sh returned 403): docs/source/collect/cluster-resources.md, the built-in redactors page and the cluster-info collector page.

Not in the JSON's 12 sources but backing text: the kubebuilder quick start (the kubebuilder commands part), the Rancher pages (the Rancher part), SUSE lifecycle and kubernetes.io/releases (the versions part), the kubectl reference (question 4 cites it).

## What the site already had

- `k8s`: control plane parts, etcd restore with the API servers stopped, odd member counts, versions and one minor at a time, kubelet skew, drain and PDBs, the AKS support window, a paragraph on operator against controller, multi-tenancy. Questions k8s-15 (GPU taint) and k8s-19 (etcd quorum).
- `k8s-bad`: the four bad states, cases devops#cs-gpu and devops#cs-start.
- `azure`: AKS node pools, ACR, upgrades, the Azure Linux 2.0 removal.
- `boot`: systemd services and a self-managed GitLab case (one Linux server, not Kubernetes).
- `worktools`: how to answer about a tool you have not used.
- No text, question or term named RKE2, Rancher, Crossplane, CRD, XRD, controller-runtime, kubebuilder or support bundle.

## What was added

- Quick review on RKE2 against AKS, controllers, Crossplane and support bundles.
- Deep dive: RKE2 install, join, HA, access, snapshots, upgrades and certificates; a who-does-what table for RKE2 and AKS; where to look on an RKE2 node; how a controller works; kubebuilder start; Crossplane v2; the order for reading a support bundle; Rancher; versions as of December 2026. Worked example: restoring a 3-server RKE2 cluster from a snapshot, with the AKS contrast.
- 5 questions, 8 terms (rke2, rancher, crossplane, composite-resource-definition, crossplane-composition, custom-resource-definition, reconcile-loop, support-bundle), 1 exercise (a crash-looping pod read through a bundle).
- Subject `k8s-self` (group ship, after `k8s-bad`). Sheets: devops/tools more, support/live more, support/tech less, swe/web more, aws-support/deploy less.

## Left out, and why

- Kyverno and admission policies (Verisign card): a topic of its own.
- ArgoCD in depth (Alarm.com posting): only the existing `gitops` term; worth its own section.
- Helm-specific install failures: no primary source read this session.
- K3s, RKE1, Rancher provisioning screens, CNI internals, other operator frameworks: no posting names them.

## Could not confirm, or worth a second look

- Rancher v2.16: the docs site opens v2.16 by default, and the SUSE mirror marks it as unreleased docs; SUSE's lifecycle page lists Rancher Prime 2.15.x (GA 27 Aug 2026) and does not show 2.16. The text says "docs v2.16" and makes no GA claim.
- Crossplane v2.5.0: GitHub shows "24 Nov" with no year; 2026 follows from the version sequence, and the docs mark v2.5 as Latest.
- My research notes once said `rke2 etcd-snapshot ls`; the documented command is `rke2 etcd-snapshot list`, which the draft uses.
- The example lists snapshots with `rke2 etcd-snapshot list` while N1 still runs; the docs do not say whether the command works with the service stopped, so the order avoids the question.
- The kubebuilder book gives no version or date on its pages.
