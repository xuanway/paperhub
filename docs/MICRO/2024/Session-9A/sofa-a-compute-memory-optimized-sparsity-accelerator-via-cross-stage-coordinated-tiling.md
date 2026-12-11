---
title: "SOFA: A Compute-Memory Optimized Sparsity Accelerator via Cross-Stage Coordinated Tiling"
description: "MICRO 2024 · Session 9A · SOFA：通过跨阶段协同分块的计算—内存优化稀疏加速器"
tags:
  - "MICRO2024"
  - "Transformer"
  - "Sparsity Accelerator"
  - "Cross-Stage Tiling"
---

# SOFA: A Compute-Memory Optimized Sparsity Accelerator via Cross-Stage Coordinated Tiling

**中文标题：** SOFA：通过跨阶段协同分块的计算—内存优化稀疏加速器

**所属 Session：** [Session 9A](index.md) · [MICRO 2024](../index.md)

**作者：** Huizheng Wang, Jiahao Fang, Xinru Tang, Zhiheng Yue, Jinxi Li, Yubin Qin, Sihan Guan, Qize Yang, Yang Wang, Chao Li, Yang Hu, Shouyi Yin

**来源：** MICRO 2024，pp. 1247–1263；[DOI](https://doi.org/10.1109/MICRO61859.2024.00093)

## 英文摘要

Benefiting from the self-attention mechanism, Transformer models have attained impressive contextual comprehension capabilities for lengthy texts. The requirements of high-throughput inference arise as the large language models (LLMs) become increasingly prevalent, which calls for large-scale token parallel processing (LTPP). However, existing dynamic sparse accelerators struggle to effectively handle LTPP, as they solely focus on separate stage optimization, and with most efforts confined to computational enhancements. By re-examining the end-to-end flow of dynamic sparse acceleration, we pinpoint an ever-overlooked opportunity that the LTPP can exploit the intrinsic coordination among stages to avoid excessive memory access and redundant computation. Motivated by our observation, we present SOFA, a cross-stage compute-memory efficient algorithm-hardware co-design, which is tailored to tackle the challenges posed by LTPP of Transformer inference effectively. We first propose a novel leading zero computing paradigm, which predicts attention sparsity by using log-based add-only operations to avoid the significant overhead of prediction. Then, a distributed sorting and a sorted updating FlashAttention mechanism are proposed with cross-stage coordinated tiling principle, which enables fine-grained and lightweight coordination among stages, helping optimize memory access and latency. Further, we propose a SOFA accelerator to support these optimizations efficiently. Extensive experiments on 20 benchmarks show that SOFA achieves 9.5× speed up and 71.5× higher energy efficiency than Nvidia A100 GPU. Compared to eight SOFA accelerators, SOFA achieves an average 15.8× energy efficiency, 10.3× area efficiency and 9.3× speed up, respectively.

## 中文摘要

得益于自注意力机制，Transformer 模型在长文本上下文理解方面取得了令人印象深刻的能力。随着大语言模型（LLM）日益普及，高通量推理的需求随之出现，这要求大规模令牌并行处理（large-scale token parallel processing，LTPP）。然而，现有动态稀疏加速器难以有效应对 LTPP：它们仅关注孤立阶段的优化，且大部分工作局限于计算层面的增强。通过重新审视动态稀疏加速的端到端流程，我们指出一个长期被忽视的机会——LTPP 可以利用各阶段之间的内在协同，来避免过度的内存访问与冗余计算。受此观察启发，我们提出 SOFA，一种跨阶段计算—内存高效的算法—硬件协同设计，专为有效应对 Transformer 推理中 LTPP 带来的挑战而量身定制。我们首先提出一种新颖的前导零（leading zero）计算范式，利用基于对数的仅加法运算来预测注意力稀疏性，从而避免预测带来的显著开销。随后，基于跨阶段协同分块原则，我们提出分布式排序机制与排序更新式 FlashAttention 机制，使各阶段之间能够进行细粒度、轻量级协同，有助于优化内存访问与时延。此外，我们提出 SOFA 加速器以高效支持这些优化。在 20 个基准上的大量实验表明，SOFA 相比 NVIDIA A100 GPU 取得 9.5× 加速与 71.5× 更高的能效。与此前八个最先进的稀疏加速器相比，SOFA 平均分别取得 15.8× 能效、10.3× 面积效率与 9.3× 加速。

## 英文关键词

Transformer; attention; sparsity accelerator; cross-stage tiling; top-k; FlashAttention; software-hardware co-design

## 中文关键词

Transformer；注意力；稀疏加速器；跨阶段分块；top-k；FlashAttention；软硬件协同设计

[返回 Session 9A](index.md) · [MICRO 2024 主页](../index.md)
