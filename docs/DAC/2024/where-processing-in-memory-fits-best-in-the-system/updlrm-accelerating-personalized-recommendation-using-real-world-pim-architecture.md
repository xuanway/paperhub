---
title: "UpDLRM: Accelerating Personalized Recommendation using Real-World PIM Architecture"
description: "DAC 2024 · Where Processing-in-Memory Fits Best in the System · UpDLRM：利用真实存内处理架构加速个性化推荐"
tags:
  - "DAC2024"
  - "processing-in-memory (PIM)"
  - "UPMEM DPU"
  - "deep learning recommendation model (DLRM)"
---

# UpDLRM: Accelerating Personalized Recommendation using Real-World PIM Architecture

**中文标题：** UpDLRM：利用真实存内处理架构加速个性化推荐

**所属 Session：** [Where Processing-in-Memory Fits Best in the System](index.md) · [DAC 2024](../index.md)

**作者：** Sitian Chen, Haobin Tan, Amelie Chi Zhou, Yusen Li, Pavan Balaji

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a211；[DOI](https://doi.org/10.1145/3649329.3658266)

## 英文摘要

Deep Learning Recommendation Models (DLRMs) have gained popularity in recommendation systems due to their effectiveness in handling large-scale recommendation tasks. The embedding layers of DLRMs have become the performance bottleneck due to their intensive needs on memory capacity and memory bandwidth. In this paper, we propose UpDLRM, which utilizes real-world processingin-memory (PIM) hardware, UPMEM DPU, to boost the memory bandwidth and reduce recommendation latency. The parallel nature of the DPU memory can provide high aggregated bandwidth for the large number of irregular memory accesses in embedding lookups, thus offering great potential to reduce the inference latency. To fully utilize the DPU memory bandwidth, we further studied the embedding table partitioning problem to achieve good workload-balance and efficient data caching. Evaluations using real-world datasets show that, UpDLRM achieves much lower inference time for DLRM compared to both CPU-only and CPU-GPU hybrid counterparts.

## 中文摘要

深度学习推荐模型（Deep Learning Recommendation Model，DLRM）因在处理大规模推荐任务方面的高效性，在推荐系统中广受欢迎。DLRM 的嵌入层由于对内存容量与内存带宽的密集需求，已成为性能瓶颈。在本文中，我们提出了 UpDLRM，它利用真实的存内处理（processing-in-memory，PIM）硬件——UPMEM DPU，来提升内存带宽并降低推荐延迟。DPU 内存的并行特性能够为嵌入查找中大量不规则内存访问提供高聚合带宽，从而在降低推理延迟方面展现出巨大潜力。为充分利用 DPU 的内存带宽，我们进一步研究了嵌入表划分问题，以实现良好的负载均衡与高效的数据缓存。使用真实数据集的评估表明，与仅用 CPU 以及 CPU-GPU 混合的方案相比，UpDLRM 为 DLRM 实现了显著更低的推理时间。

## 英文关键词

processing-in-memory (PIM) ; UPMEM DPU ; deep learning recommendation model (DLRM) ; embedding table partitioning ; inference latency

## 中文关键词

存内处理（PIM）；UPMEM DPU；深度学习推荐模型（DLRM）；嵌入表划分；推理延迟

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
