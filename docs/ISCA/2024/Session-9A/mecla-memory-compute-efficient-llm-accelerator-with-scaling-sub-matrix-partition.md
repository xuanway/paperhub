---
title: "MECLA: Memory-Compute-Efficient LLM Accelerator with Scaling Sub-matrix Partition"
description: "ISCA 2024 · Session 9A · MECLA：采用缩放子矩阵划分的内存-计算高效 LLM 加速器"
tags:
  - "ISCA2024"
  - "large language model"
  - "transformer"
  - "accelerator"
---

# MECLA: Memory-Compute-Efficient LLM Accelerator with Scaling Sub-matrix Partition

**中文标题：** MECLA：采用缩放子矩阵划分的内存-计算高效 LLM 加速器

**所属 Session：** [Session 9A](index.md) · [ISCA 2024](../index.md)

**作者：** Yubin Qin, Yang Wang, Zhiren Zhao, Xiaolong Yang, Yang Zhou, Shaojun Wei, Yang Hu, Shouyi Yin

**来源：** ISCA 2024，pp. 1032–1047；[DOI](https://doi.org/10.1109/ISCA59077.2024.00079)

## 英文摘要

Large language models (LLMs) have been showing surprising performance in processing language tasks, bringing a new prevalence to deploy LLM from cloud to edge. However, being a scaling auto-regressive Transformer with a huge parameter amount and generating output one by one, LLM introduces overwhelming memory footprints and computation during its inference, especially from its linear layers. For example, generating 32 output tokens with LLaMA-7B LLM requires 14GB of weight data and performs over 400 billion operations (98% from linear layers), which is far beyond the capability of consumer-level GPU and traditional accelerators. To solve these issues, we propose a memory-compute-efficient LLM accelerator, MECLA, with a parameter-efficient scaling sub-matrix partition method (SSMP). It decomposes large weight matrices into several tiny-scale source sub-matrices (SS) and derived sub-matrices (DS). Each DS can be obtained by scaling the corresponding SS with a scalar. For memory issues, SSMP avoids accessing the full weight matrix but only requires small SS and DS scaling scalars. For computation issues, the proposed MECLA processor fully exploits the intermediate data reuse of matrix multiplication via on-chip matrix regrouping, inner-product multiplication re-association, and outer-product partial sum reuse. Experiments on 20 benchmarks show that MECLA reduces memory access and computation by 83.6% and 72.2%. It achieves an energy efficiency of 7088GOPS/W. Compared to V100 GPU and state-of-the-art Transformer accelerator SpAtten and FACT, MECLA saves 113.14×, 12.99×, and 1.62× higher energy efficiency.

## 中文摘要

大语言模型（LLM）在处理语言任务时展现出了令人惊讶的性能，使 LLM 从云端到边缘的部署成为一种新的流行趋势。然而，LLM 作为一种规模不断扩大的自回归 Transformer，参数量巨大并且逐个地生成输出，从而在其推理过程中引入了难以承受的内存占用与计算量，尤其是来自其线性层（linear layer）的部分。例如，使用 LLaMA-7B 这一 LLM 生成 32 个输出 token 需要 14GB 的权重数据，并执行超过 4000 亿次运算（其中 98% 来自线性层），这远远超出了消费级 GPU 与传统加速器的能力。为解决这些问题，我们提出了一种内存与计算高效的 LLM 加速器 MECLA，它采用参数高效的缩放子矩阵划分方法（scaling sub-matrix partition, SSMP）。该方法将大型权重矩阵分解为若干极小规模的源子矩阵（source sub-matrix, SS）与派生子矩阵（derived sub-matrix, DS）。每个 DS 都可以通过对相应的 SS 乘以一个标量缩放而得到。在内存方面，SSMP 避免访问完整的权重矩阵，而只需访问小规模的 SS 以及 DS 的缩放标量。在计算方面，所提出的 MECLA 处理器通过片上矩阵重组（on-chip matrix regrouping）、内积乘法重结合（inner-product multiplication re-association）以及外积部分和重用（outer-product partial sum reuse），充分挖掘矩阵乘法的中间数据重用。在 20 个基准测试上的实验表明，MECLA 将内存访问量与计算量分别减少了 83.6% 与 72.2%。它实现了 7088GOPS/W 的能效。与 V100 GPU 以及最先进的 Transformer 加速器 SpAtten 和 FACT 相比，MECLA 的能效分别高出 113.14×、12.99× 和 1.62×。

## 英文关键词

large language model; transformer; accelerator; artificial intelligence

## 中文关键词

大语言模型；Transformer；加速器；人工智能

[返回 Session 9A](index.md) · [ISCA 2024 主页](../index.md)
