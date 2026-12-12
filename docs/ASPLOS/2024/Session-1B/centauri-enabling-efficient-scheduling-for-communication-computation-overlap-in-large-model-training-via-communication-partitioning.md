---
title: "Centauri: Enabling Efficient Scheduling for Communication-Computation Overlap in Large Model Training via Communication Partitioning"
description: "ASPLOS 2024 · Session 1B · Centauri：通过通信划分实现大模型训练中通信与计算重叠的高效调度"
tags:
  - "ASPLOS2024"
  - "large language model training"
  - "communication-computation overlap"
  - "communication partitioning"
---

# Centauri: Enabling Efficient Scheduling for Communication-Computation Overlap in Large Model Training via Communication Partitioning

**中文标题：** Centauri：通过通信划分实现大模型训练中通信与计算重叠的高效调度

**所属 Session：** [Session 1B](index.md) · [ASPLOS 2024](../index.md)

**作者：** Chang Chen, Xiuhong Li, Qianchao Zhu, Jiangfei Duan, Peng Sun, Xingcheng Zhang, Chao Yang

**来源：** ASPLOS 2024 第 3 卷，pp. 178–191；[DOI](https://doi.org/10.1145/3620666.3651379)

## 英文摘要

Efficiently training large language models (LLMs) necessitates the adoption of hybrid parallel methods, integrating multiple communications collectives within distributed partitioned graphs. Overcoming communication bottlenecks is crucial and is often achieved through communication and computation overlaps. However, existing overlap methodologies tend to lean towards either fine-grained kernel fusion or limited operation scheduling, constraining performance optimization in heterogeneous training environments. This paper introduces Centauri, an innovative framework that encompasses comprehensive communication partitioning and hierarchical scheduling schemes for optimized overlap. We propose a partition space comprising three inherent abstraction dimensions: primitive substitution, topology-aware group partitioning, and workload partitioning. These dimensions collectively create a comprehensive optimization space for efficient overlap. To determine the efficient overlap of communication and computation operators, we decompose the scheduling tasks in hybrid parallel training into three hierarchical tiers: operation, layer, and model. Through these techniques, Centauri effectively overlaps communication latency and enhances hardware utilization. Evaluation results demonstrate that Centauri achieves up to 1.49× speedup over prevalent methods across various parallel training configurations.

## 中文摘要

高效地训练大语言模型（LLM）需要采用混合并行方法，在分布式的划分图中整合多种通信集合。克服通信瓶颈至关重要，通常通过通信与计算的重叠来实现。然而，现有的重叠方法往往倾向于细粒度内核融合或有限的操作调度，限制了异构训练环境中的性能优化。本文提出 Centauri，一个创新框架，包含全面的通信划分与分层调度方案以实现优化的重叠。我们提出一个划分空间，由三个内在的抽象维度组成：原语替换、拓扑感知的分组划分以及工作负载划分。这些维度共同构成一个全面的优化空间，以实现高效重叠。为确定通信与计算算子的高效重叠方式，我们将混合并行训练中的调度任务分解为三个层次等级：操作、层和模型。通过这些技术，Centauri 有效地重叠了通信时延并提升了硬件利用率。评估结果表明，在各种并行训练配置下，Centauri 相比流行方法实现了最高 1.49× 的加速。

## 英文关键词

large language model training ; communication-computation overlap ; communication partitioning ; hierarchical scheduling ; hybrid parallelism

## 中文关键词

大语言模型训练；通信-计算重叠；通信划分；分层调度；混合并行

[返回 Session 1B](index.md) · [ASPLOS 2024 主页](../index.md)