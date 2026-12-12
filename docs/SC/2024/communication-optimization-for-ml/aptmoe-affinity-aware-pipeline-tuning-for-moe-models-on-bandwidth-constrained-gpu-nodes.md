---
title: "APTMoE: Affinity-aware Pipeline Tuning for MoE Models on Bandwidth-constrained GPU Nodes"
description: "SC 2024 · Communication Optimization for ML · APTMoE：面向带宽受限 GPU 节点的 MoE 模型亲和感知流水线调优"
tags:
  - "SC2024"
  - "Artificial Intelligence/Machine Learning"
  - "Distributed Computing"
  - "Heterogeneous Computing"
---

# APTMoE: Affinity-aware Pipeline Tuning for MoE Models on Bandwidth-constrained GPU Nodes

**中文标题：** APTMoE：面向带宽受限 GPU 节点的 MoE 模型亲和感知流水线调优

**所属 Session：** [Communication Optimization for ML](index.md) · [SC 2024](../index.md)

**作者：** Yuanxin Wei, Jiangsu Du, Jiazhi Jiang, Xiao Shi, Xianwei Zhang, Dan Huang, Nong Xiao, Yutong Lu

**来源：** SC 2024，pp. 1436–1449；[DOI](https://doi.org/10.1109/SC41406.2024.00096)

## 英文摘要

Recently, the sparsely-gated Mixture-Of-Experts (MoE) architecture has garnered significant attention. To benefit a wider audience, fine-tuning MoE models on more affordable clusters, which are typically a limited number of bandwidth-constrained GPU nodes, holds promise. However, it is non-trivial to apply existing cost-effective fine-tuning approaches to MoE models, due to the increased ratio of data to computation. In this paper, we introduce APTMoE, which employs affinity-aware pipeline parallelism for fine-tuning MoE models on bandwidth-constrained GPU nodes. We propose an affinity-aware offloading technique that enhances pipeline parallelism for both computational efficiency and model size, and it benefits from a hierarchical loading strategy and a demand-priority scheduling strategy. To improve the computation efficiency and reduce the data movement volume, the hierarchical loading strategy designs three loading phases and efficiently allocates computation across GPUs and CPUs during these phases, leveraging different levels of expert popularity and computation affinity. With the aim of alleviating the mutual interference among the three loading phases and maximizing the bandwidth utilization, the demand-priority scheduling strategy proactively and dynamically coordinates the loading execution order. Experiments demonstrate that APTMoE outperforms existing methods in most cases. Particularly, APTMoE successfully fine-tunes a 61.2B MoE model on 4 Nvidia A800 GPUs(40GB) and achieves up to 33% throughput improvement compared to the SOTA method.

## 中文摘要

近年来，稀疏门控的专家混合（Mixture-Of-Experts，MoE）架构引起了广泛关注。为了让更广泛的用户受益，在更经济实惠的集群上微调 MoE 模型具有广阔前景，这类集群通常由数量有限、带宽受限的 GPU 节点组成。然而，由于数据与计算之比的增加，将现有的高性价比微调方法应用于 MoE 模型并非易事。本文提出 APTMoE，它采用亲和感知的流水线并行来在带宽受限的 GPU 节点上微调 MoE 模型。我们提出了一种亲和感知的卸载技术，从计算效率和模型规模两方面增强流水线并行，该技术得益于分层加载策略和需求优先调度策略。为提高计算效率并减少数据移动量，分层加载策略设计了三个加载阶段，并在这些阶段中利用不同层级的专家热度与计算亲和性，在 GPU 与 CPU 之间高效地分配计算。为缓解三个加载阶段之间的相互干扰并最大化带宽利用率，需求优先调度策略主动且动态地协调加载的执行顺序。实验表明，APTMoE 在大多数情况下优于现有方法。特别是，APTMoE 成功在 4 块 Nvidia A800 GPU（40GB）上微调了一个 61.2B 的 MoE 模型，与 SOTA 方法相比吞吐量最高提升 33%。

## 英文关键词

Large language models, Hardware acceleration, High performance computing

## 中文关键词

大语言模型；硬件加速；高性能计算

[返回 Communication Optimization for ML](index.md) · [SC 2024 主页](../index.md)
