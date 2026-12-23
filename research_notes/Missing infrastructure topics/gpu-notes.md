# gpu: notes for the lead (gaps-infra, 2026-12-23)

Draft: `drafts/gpu.json`. Validator: `OK: 6 questions, 8 terms, 1 exercises, quick review 692 words, deep dive 1997 words.`

## Sources opened (all read 2026-12-23)

NVIDIA, GPU health:
- https://docs.nvidia.com/deploy/xid-errors/index.html, .../working-with-xid-errors.html, .../analyzing-xid-catalog.html (last updated Dec 22, 2026; Xid names and actions, log formats)
- https://docs.nvidia.com/deploy/gpu-debug-guidelines/index.html and .../gpu-node-triage.html (updated Nov 11, 2026)
- https://docs.nvidia.com/deploy/a100-gpu-mem-error-mgmt/index.html and its pages on row remapping, error containment, user visible statistics and the RMA policy (updated Nov 11, 2026)
- https://docs.nvidia.com/deploy/nvidia-smi/index.html (ECC counts, `-d` types, Row Remapper fields, `--gpu-reset`)
- https://docs.nvidia.com/datacenter/dcgm/latest/user-guide/feature-overview.html (groups, health watches, documented outputs)
- https://docs.nvidia.com/datacenter/dcgm/latest/user-guide/dcgm-diagnostics.html (levels and run times; updated 2026-06-17)

NVIDIA, Kubernetes:
- https://docs.nvidia.com/datacenter/cloud-native/gpu-operator/latest/troubleshooting.html (the 7-GPU node, device plugin Xid lines, dmesg line)
- .../gpu-operator/latest/gpu-sharing.html (time-slicing), .../gpu-operator-mig.html, .../getting-started.html, .../overview.html, .../release-notes.html (v26.7.3)
- https://docs.nvidia.com/datacenter/tesla/mig-user-guide/index.html and its supported GPUs and profiles pages (updated Nov 4, 2026)

NVIDIA, clusters and fabrics:
- DGX SuperPOD B200: index, dgx-superpod-components, network-fabrics (updated Sep 2, 2026) and storage-architecture pages under https://docs.nvidia.com/dgx-superpod/reference-architecture-scalable-infrastructure-b200/latest/
- DGX SuperPOD GB200 components (updated Nov 19, 2025), H100 network fabrics, Rubin x86 network fabrics (updated Dec 16, 2026)
- https://docs.nvidia.com/dgx/dgxb200-user-guide/introduction-to-dgxb200.html (14.3 kW, airflow, NICs; updated Oct 17, 2026)
- https://www.nvidia.com/en-us/data-center/nvlink/, https://www.nvidia.com/en-us/networking/spectrumx/
- https://networking-docs.nvidia.com/mlnxofedswum/24010331/rdma (RoCE, PFC; updated Feb 8, 2026)
- https://docs.nvidia.com/deeplearning/nccl/user-guide/docs/usage/collectives.html (AllReduce)

Schedulers and quotas:
- https://kubernetes.io/docs/tasks/manage-gpus/scheduling-gpus/, .../compute-storage-net/device-plugins/, .../policy/resource-quotas/ (last modified Dec 20, 2026), .../scheduling-eviction/dynamic-resource-allocation/
- Kueue: https://kueue.sigs.k8s.io/docs/overview/, .../concepts/cluster_queue/, .../concepts/local_queue/, .../tasks/run/jobs/
- Slurm 26.11: https://slurm.schedmd.com/gres.html, .../scontrol.html, .../sinfo.html, .../priority_multifactor.html

Serving:
- https://huggingface.co/docs/text-generation-inference/index (maintenance mode notice, no date)
- https://docs.vllm.ai/en/latest/

Not in the JSON's 12 sources but backing text: the DGX B200 user guide (question 5), ResourceQuota (question 4), scontrol (question 6), Kueue, DCGM diagnostics, the SuperPOD storage page, NVLink and Spectrum-X pages, the RoCE manual and NCCL.

## What the site already had

- `hw-diag`: SEL, corrected against uncorrected ECC, rasdaemon. `hw`: BMC, IPMI, Redfish.
- `k8s-bad`: case devops#cs-gpu (Pending on an untolerated taint and `Insufficient nvidia.com/gpu`) and devops#cs-start. `k8s`: question k8s-15 on the GPU taint.
- `ml`: design#llmwork (prefill, decode, KV cache, vLLM); no TGI.
- `dc-power`: liquid cooling and CDUs. `dc-capacity`: kW per cabinet. `dc-supply`: lead times. industry#dc-money: neoclouds.
- `nvidia-smi` appeared once (guide psk-torch). No text on DCGM, Xid, row remapping, MIG, time-slicing, device plugins, GPU quotas, Kueue, Slurm, NVLink, InfiniBand, RoCE or GPU cluster BOMs.

## What was added

- Quick review: health signals, acting by the Xid, fabrics, scheduling and sharing, building a cluster.
- Deep dive: a triage path; worked example of an 8-GPU node showing 7 after Xid 79, built only from NVIDIA's documented outputs; parts on Xids, ECC and row remapping, DCGM (with NVIDIA's documented health warning), links inside and between servers, rail-optimized and non-blocking fabrics, Slurm against Kubernetes, sharing GPUs between teams, what goes into a cluster build, storage and checkpoints, TGI and vLLM, the GPU Operator.
- 6 questions, 8 terms (xid-error, dcgm, row-remapping, mig, gpu-time-slicing, gpu-device-plugin, infiniband, roce), 1 exercise (a slow node with a DCGM PCIe warning).
- Subject `gpu` (group dc, after `hw-diag`). Sheets: support/tech more, dc-tech/tech less, pm/tech more, logistics/tech more, dc-capacity/tech less, swe/design more, solutions/tech more, devops/tools less.

## Left out, and why

- AMD Instinct and rocm-smi (Vultr FDE posting): AMD docs not read this session.
- GPU, switch and optics lead times: no primary source with current numbers; the text says to quote suppliers with a date and links `dc-supply`.
- DRA beyond one line, Fabric Manager and UFM tools, InfiniBand port commands, model storage for many teams, bare metal provisioning and firmware updates.

## Could not confirm, or worth a second look

- No NVIDIA sample of `nvidia-smi` row remapper output exists in the docs read, so the fields are described in words, never shown as output.
- DCGM run times disagree between pages (feature overview: level 3 about 15 minutes; diagnostics page: under 10 minutes on 4 Hopper GPUs and under 35 on 8; triage page: about 30 minutes), so the text gives no time for level 3.
- The TGI maintenance notice has no date.
- In the Xid catalog, Xid 31's in-operation action is `RESTART_APP`, while the triage guide's advice for it differs; Xid 31 is left out of the table for that reason.
- "Rail" is explained in plain words (the same link on every server meets at the same leaf); NVIDIA's page says each group of 32 is rail-aligned, one hop apart within a rail and through the spine between rails.
- Tier choice: support is less (no support posting names GPUs) while the support/tech sheet is more, because the Vultr FDE card (#100, role solutions) says to study the support sheet.
