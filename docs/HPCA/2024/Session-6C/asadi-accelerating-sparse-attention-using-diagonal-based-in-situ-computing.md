---
title: "ASADI: Accelerating Sparse Attention Using Diagonal-based In-Situ Computing"
description: "HPCA 2024 · Accelerator"
tags:
  - "HPCA2024"
  - "Accelerator"
---

# ASADI: Accelerating Sparse Attention Using Diagonal-based In-Situ Computing

**作者：** Huize Li, Zhaoying Li, Zhenyu Bai, Tulika Mitra（National University of Singapore）

**会议：** HPCA 2024，pp. 774–787；[DOI](https://doi.org/10.1109/HPCA57654.2024.00065)

---

## 中文标题

ASADI：利用基于对角线的原位计算加速稀疏注意力

## 英文摘要

The self-attention mechanism is the performance bottleneck of Transformer-based language models, particularly for long sequences. Researchers have proposed using sparse attention to speed up the Transformer. However, sparse attention introduces significant random access overhead, limiting computational efficiency. To mitigate this issue, researchers attempt to improve data reuse by utilizing row/column locality. Unfortunately, we find that sparse attention does not naturally exhibit strong row/column locality, but instead has excellent diagonal locality. Thus, it is worthwhile to use diagonal compression (DIA) format. However, existing sparse matrix computation paradigms struggle to efficiently support DIA format in attention computation. To address this problem, we propose ASADI, a novel software-hardware co-designed sparse attention accelerator. In the software side, we propose a new sparse matrix computation paradigm that directly supports the DIA format in self-attention computation. In the hardware side, we present a novel sparse attention accelerator that efficiently implements our computation paradigm using highly parallel in-situ computing. We thoroughly evaluate ASADI across various models and datasets. Our experimental results demonstrate an average performance improvement of 18.6× and energy savings of 2.9× compared to a PIM-based baseline.

## 中文摘要

自注意力机制是基于 Transformer 的语言模型的性能瓶颈，对长序列尤为如此。研究者提出用稀疏注意力来加速 Transformer。然而，稀疏注意力引入了显著的随机访问开销，限制了计算效率。为缓解该问题，研究者试图利用行/列局部性来提升数据复用。遗憾的是，我们发现稀疏注意力并不天然具备强行/列局部性，反而具有出色的对角线局部性。因此，采用对角线压缩（DIA）格式是值得的。然而，现有稀疏矩阵计算范式难以在注意力计算中高效支持 DIA 格式。为解决该问题，我们提出 ASADI——一种新颖的软硬件协同设计稀疏注意力加速器。在软件侧，我们提出一种新的稀疏矩阵计算范式，可直接在自注意力计算中支持 DIA 格式；在硬件侧，我们提出一种新颖的稀疏注意力加速器，利用高度并行的原位计算高效实现该计算范式。我们在多种模型与数据集上全面评估了 ASADI。实验结果表明，相比基于 PIM 的基线，它平均取得 18.6× 的性能提升与 2.9× 的节能。

## 英文关键词

processing-in-memory; sparse attention; diagonal compression format

## 中文关键词

存内处理；稀疏注意力；对角线压缩格式

[返回 Session 6C](index.md) · [HPCA 2024 主页](../index.md)
