---
title: "AdaPipe: Optimizing Pipeline Parallelism with Adaptive Recomputation and Partitioning"
description: "ASPLOS 2024 · Session 11C · AdaPipe：以自适应重计算与划分优化流水线并行"
tags:
  - "ASPLOS2024"
  - "pipeline parallelism"
  - "recomputation"
  - "stage partitioning"
---

# AdaPipe: Optimizing Pipeline Parallelism with Adaptive Recomputation and Partitioning

**中文标题：** AdaPipe：以自适应重计算与划分优化流水线并行

**所属 Session：** [Session 11C](index.md) · [ASPLOS 2024](../index.md)

**作者：** Zhenbo Sun, Huanqi Cao, Yuanwei Wang, Guanyu Feng, Shengqi Chen, Haojie Wang, Wenguang Chen

**来源：** ASPLOS 2024 第 3 卷，pp. 86–100；[DOI](https://doi.org/10.1145/3620666.3651359)

## 英文摘要

Large language models (LLMs) have demonstrated powerful capabilities, requiring huge memory with their increasing sizes and sequence lengths, thus demanding larger parallel systems. The broadly adopted pipeline parallelism introduces even heavier and unbalanced memory consumption. Recomputation is a widely employed technique to mitigate the problem but introduces extra computation overhead. This paper proposes AdaPipe, which aims to find the optimized recomputation and pipeline stage partitioning strategy. AdaPipe employs adaptive recomputation to maximize memory utilization and reduce the computation cost of each pipeline stage. A flexible stage partitioning algorithm is also adopted to balance the computation between different stages. We evaluate AdaPipe by training two representative models, GPT-3 (175B) and Llama 2 (70B), achieving up to 1.32× and 1.22× speedup on clusters with NVIDIA GPUs and Ascend NPUs respectively.

## 中文摘要

大型语言模型（LLM）已展现出强大的能力，随着其规模与序列长度的增长，它们需要巨大的内存，因而需要更大规模的并行系统。被广泛采用的流水线并行引入了更重且不均衡的内存消耗。重计算是一种广泛使用的缓解该问题的技术，但会带来额外的计算开销。本文提出 AdaPipe，旨在寻找优化的重计算与流水线阶段划分策略。AdaPipe 采用自适应重计算以最大化内存利用率并降低每个流水线阶段的计算开销。它还采用灵活的阶段划分算法来平衡不同阶段之间的计算。我们通过训练两个代表性模型 GPT-3（175B）和 Llama 2（70B）来评估 AdaPipe，在配备 NVIDIA GPU 和昇腾（Ascend）NPU 的集群上分别实现高达 1.32× 和 1.22× 的加速。

## 英文关键词

pipeline parallelism ; recomputation ; stage partitioning ; memory utilization ; LLM training

## 中文关键词

流水线并行；重计算；阶段划分；内存利用率；LLM 训练

[返回 Session 11C](index.md) · [ASPLOS 2024 主页](../index.md)