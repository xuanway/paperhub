---
title: "ALISA: Accelerating Large Language Model Inference via Sparsity-Aware KV Caching"
description: "ISCA 2024 · Session 8B · ALISA：通过稀疏感知 KV 缓存加速大语言模型推理"
tags:
  - "ISCA2024"
  - "Large Language Models"
  - "Machine Learning Systems"
---

# ALISA: Accelerating Large Language Model Inference via Sparsity-Aware KV Caching

**中文标题：** ALISA：通过稀疏感知 KV 缓存加速大语言模型推理

**所属 Session：** [Session 8B](index.md) · [ISCA 2024](../index.md)

**作者：** Youpeng Zhao, Di Wu, Jun Wang

**来源：** ISCA 2024，pp. 1005–1017；[DOI](https://doi.org/10.1109/ISCA59077.2024.00077)

## 英文摘要

The Transformer architecture has significantly advanced natural language processing (NLP) and has been foundational in developing large language models (LLMs) such as LLaMA and OPT, which have come to dominate a broad range of NLP tasks. Despite their superior accuracy, LLMs present unique challenges in practical inference, concerning the compute and memory-intensive nature. Thanks to the auto-regressive characteristic of LLM inference, KV caching for the attention layers in Transformers can effectively accelerate LLM inference by substituting quadratic-complexity computation with linear-complexity memory accesses. Yet, this approach requires increasing memory as demand grows for processing longer sequences. The overhead leads to reduced throughput due to I/O bottlenecks and even out-of-memory errors, particularly on resource-constrained systems like a single commodity GPU. In this paper, we propose ALISA, a novel algorithm-system co-design solution to address the challenges imposed by KV caching. On the algorithm level, ALISA prioritizes tokens that are most important in generating a new token via a Sparse Window Attention (SWA) algorithm. SWA introduces high sparsity in attention layers and reduces the memory footprint of KV caching at negligible accuracy loss. On the system level, ALISA employs three-phase token-level dynamical scheduling and optimizes the trade-off between caching and recomputation, thus maximizing the overall performance in resource-constrained systems. In a single GPU-CPU system, we demonstrate that under varying workloads, ALISA improves the throughput of baseline systems such as FlexGen and vLLM by up to 3× and 1.9×, respectively.

## 中文摘要

Transformer 架构显著推动了自然语言处理（NLP）的发展，并为 LLaMA 与 OPT 等大语言模型（LLM）的开发奠定了基础，这些模型已在广泛范围的 NLP 任务中占据主导地位。尽管 LLM 具有卓越的准确率，但其计算密集与内存密集的特性在实际推理中带来了独特的挑战。得益于 LLM 推理的自回归（autoregressive）特性，针对 Transformer 中注意力层的 KV 缓存能够以线性复杂度的内存访问替代平方复杂度的计算，从而有效加速 LLM 推理。然而，随着处理更长序列的需求增长，该方法需要不断增加存储空间。这一开销因 I/O 瓶颈导致吞吐量下降，甚至引发内存不足（out-of-memory）错误，在诸如单块商用 GPU 这类资源受限的系统上尤为突出。在本文中，我们提出 ALISA，一种新颖的算法-系统协同设计解决方案，以应对 KV 缓存带来的挑战。在算法层面，ALISA 通过稀疏窗口注意力（SWA）算法，优先关注在生成新词元（token）时最重要的那些词元。SWA 在注意力层中引入高度稀疏性，并在准确率损失可忽略的情况下降低 KV 缓存的内存占用。在系统层面，ALISA 采用三阶段的词元级动态调度，并优化缓存与重计算之间的权衡，从而在资源受限系统中最大化整体性能。在单一 GPU-CPU 系统中，我们证明在不同工作负载下，ALISA 将 FlexGen 与 vLLM 等基线系统的吞吐量分别提升至多 3× 和 1.9×。

## 英文关键词

Large Language Models; Machine Learning Systems

## 中文关键词

大语言模型；机器学习系统

[返回 Session 8B](index.md) · [ISCA 2024 主页](../index.md)
