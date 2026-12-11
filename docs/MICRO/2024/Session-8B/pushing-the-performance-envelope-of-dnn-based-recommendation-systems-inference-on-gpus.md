---
title: "Pushing the Performance Envelope of DNN-based Recommendation Systems Inference on GPUs"
description: "MICRO 2024 · Session 8B · 突破 GPU 上 DNN 推荐系统推理的性能边界"
tags:
  - "MICRO2024"
  - "Recommendation Systems"
  - "Prefetching"
  - "Warp-Level Parallelism"
---

# Pushing the Performance Envelope of DNN-based Recommendation Systems Inference on GPUs

**中文标题：** 突破 GPU 上 DNN 推荐系统推理的性能边界

**所属 Session：** [Session 8B](index.md) · [MICRO 2024](../index.md)

**作者：** Rishabh Jain, Vivek M. Bhasi, Adwait Jog, Anand Sivasubramaniam, Mahmut T. Kandemir, Chita R. Das

**来源：** MICRO 2024，pp. 1217–1232；[DOI](https://doi.org/10.1109/MICRO61859.2024.00091)

## 英文摘要

Personalized recommendation is a ubiquitous application on the internet, with many industries and hyperscalers extensively leveraging Deep Learning Recommendation Models (DLRMs) for their personalization needs (like ad serving or movie suggestions). With growing model and dataset sizes pushing computation and memory requirements, GPUs are being increasingly preferred for executing DLRM inference. However, serving newer DLRMs, while meeting acceptable latencies, continues to remain challenging, making traditional deployments increasingly more GPU-hungry, resulting in higher inference serving costs. In this paper, we show that the embedding stage continues to be the primary bottleneck in the GPU inference pipeline, leading up to a 3.2× embedding-only performance slowdown. To thoroughly grasp the problem, we conduct a detailed microarchitecture characterization and highlight the presence of low occupancy in the standard embedding kernels. By leveraging direct compiler optimizations, we achieve optimal occupancy, pushing the performance by up to 53%. Yet, long memory latency stalls continue to exist. To tackle this challenge, we propose specialized plug-and-play-based software prefetching and L2 pinning techniques, which help in hiding and decreasing the latencies. Further, we propose combining them, as they complement each other. Experimental evaluations using A100 GPUs with large models and datasets show that our proposed techniques improve performance by up to 103% for the embedding stage, and up to 77% for the overall DLRM inference pipeline.

## 中文摘要

个性化推荐是互联网上无处不在的应用，众多行业与超大规模云厂商广泛利用深度学习推荐模型（DLRM）满足其个性化需求（例如广告投放或影片推荐）。随着模型与数据集规模增长推高计算与内存需求，GPU 在 DLRM 推理执行中愈发受青睐。然而，在满足可接受时延的同时服务更新的 DLRM 仍具挑战，使传统部署对 GPU 的需求越来越高，推高了推理服务成本。本文表明，嵌入（embedding）阶段仍是 GPU 推理流水线中的主要瓶颈，可导致最高 3.2× 的“仅嵌入阶段”性能下降。为深入把握该问题，我们开展了细致的微架构刻画，并指出标准嵌入核函数中存在低占用率（low occupancy）现象。借助直接的编译器优化，我们实现了最优占用率，将性能提升最高 53%；但长时间的内存时延停顿依然存在。为应对这一挑战，我们提出基于即插即用方式的专用软件预取与 L2 驻留（L2 pinning）技术，有助于隐藏并降低时延。此外，我们提出将二者结合，因为它们彼此互补。使用 A100 GPU、大模型与大数据集开展的实验评估表明，我们所提技术使嵌入阶段性能提升最高 103%，使整体 DLRM 推理流水线提升最高 77%。

## 英文关键词

Recommendation Systems; Multi-threading; Warp-Level-Parallelism; Embeddings; memory-latency bound; Long latency load stalls; Prefetching; Cache residency control

## 中文关键词

推荐系统；多线程；线程束级并行；嵌入；内存时延受限；长时延加载停顿；预取；缓存驻留控制

## 代码与研究制品

- 研究制品归档：[https://doi.org/10.5281/zenodo.13325108](https://doi.org/10.5281/zenodo.13325108)

以上入口来自论文正文或 Artifact 附录。

[返回 Session 8B](index.md) · [MICRO 2024 主页](../index.md)
