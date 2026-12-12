---
title: "Orion: Interference-aware, Fine-grained GPU Sharing for ML Applications"
description: "EuroSys 2024 · Session K · Orion：面向 ML 应用的干扰感知细粒度 GPU 共享"
tags:
  - "EuroSys2024"
  - "Machine Learning"
  - "GPUs"
---

# Orion: Interference-aware, Fine-grained GPU Sharing for ML Applications

**中文标题：** Orion：面向 ML 应用的干扰感知细粒度 GPU 共享

**所属 Session：** [Session K](index.md) · [EuroSys 2024](../index.md)

**作者：** Foteini Strati, Xianzhe Ma, Ana Klimovic（ETH Zurich）

**来源：** EuroSys 2024，pp. 1075–1092；[DOI](https://doi.org/10.1145/3627703.3629578)

## 英文摘要

GPUs are critical for maximizing the throughput-per-Watt of deep neural network (DNN) applications. However, DNN applications often underutilize GPUs, even when using large batch sizes and eliminating input data processing or communication stalls. DNN workloads consist of data-dependent operators, with different compute and memory requirements. While an operator may saturate GPU compute units or memory bandwidth, it often leaves other GPU resources idle. Despite the prevalence of GPU sharing techniques, current approaches are not sufficiently fine-grained or interference-aware to maximize GPU utilization while minimizing interference at the granularity of 10s of mu s. We propose Orion, a system that transparently intercepts GPU kernel launches from multiple clients sharing a GPU. Orion schedules work on the GPU at the granularity of individual operators and minimizes interference by taking into account each operator's compute and memory requirements. We integrate Orion in PyTorch and demonstrate its benefits in various DNN workload collocation use cases. Orion significantly improves tail latency compared to state-of-the-art baselines for a high-priority inference job while collocating best-effort inference jobs to increase per-GPU request throughput by up to 7.3×, or while collocating DNN training, saving up to 1.49× in training costs compared to dedicated GPU allocation.

## 中文摘要

GPU 对于最大化深度神经网络（DNN）应用的每瓦吞吐量至关重要。然而，DNN 应用往往无法充分利用 GPU，即使在采用较大的批量大小、并消除了输入数据处理或通信停顿的情况下也是如此。DNN 负载由依赖数据的算子构成，这些算子对计算和内存的需求各不相同。某个算子可能使 GPU 的计算单元或内存带宽达到饱和，但它常常让其他 GPU 资源处于空闲状态。尽管 GPU 共享技术已相当普遍，但当前的方法在细粒度程度与干扰感知方面仍不够充分，难以在数十微秒（10s of μs）的粒度上既最大化 GPU 利用率又最小化干扰。我们提出 Orion，一个能够透明地拦截来自共享同一块 GPU 的多个客户端的 GPU 内核启动的系统。Orion 以单个算子为粒度在 GPU 上调度工作，并通过考虑每个算子的计算与内存需求来最小化干扰。我们将 Orion 集成进 PyTorch，并在多种 DNN 负载混布的用例中展示了它的优势。与最先进的基线相比，Orion 显著改善了高优先级推理作业的尾延迟，同时混布尽力而为的推理作业，可将单 GPU 的请求吞吐量最多提升 7.3×；或者在混布 DNN 训练时，与独占式 GPU 分配相比最多节省 1.49× 的训练成本。

## 英文关键词

Machine Learning; GPUs

## 中文关键词

机器学习；GPU

## 代码与研究制品

- 代码仓库：[https://github.com/eth-easl/orion](https://github.com/eth-easl/orion)

以上入口来自论文正文或 Artifact 附录。

[返回 Session K](index.md) · [EuroSys 2024 主页](../index.md)
