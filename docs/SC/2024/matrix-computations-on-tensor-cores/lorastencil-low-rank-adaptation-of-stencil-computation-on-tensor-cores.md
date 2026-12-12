---
title: "LoRAStencil: Low-Rank Adaptation of Stencil Computation on Tensor Cores"
description: "SC 2024 · Matrix Computations on Tensor Cores · LoRAStencil：张量核心上模板计算的低秩适配"
tags:
  - "SC2024"
  - "Accelerators"
  - "Algorithms"
  - "Data Compression"
---

# LoRAStencil: Low-Rank Adaptation of Stencil Computation on Tensor Cores

**中文标题：** LoRAStencil：张量核心上模板计算的低秩适配

**所属 Session：** [Matrix Computations on Tensor Cores](index.md) · [SC 2024](../index.md)

**作者：** Yiwei Zhang, Kun Li, Liang Yuan, Jiawen Cheng, Yunquan Zhang, Ting Cao, Mao Yang

**来源：** SC 2024，pp. 839–855；[DOI](https://doi.org/10.1109/SC41406.2024.00059)

## 英文摘要

Stencil computations play a pivotal role in numerous scientific and industrial applications, yet their efficient execution on specialized hardware accelerators like Tensor Core Units (TCUs) remains a challenge. This paper introduces LoRAStencil1, a novel stencil computing system designed to mitigate memory access redundancies on TCUs through low-rank adaptation. We first identify a nuanced form of this redundancy, dimension residue, specific to TCUs. Then LoRAStencil leverages orchestrated mathematical transformations to decompose stencil weight matrices into smaller rank-1 matrices, facilitating efficient data gathering along residual dimensions. It comprises three key components: memory-efficient Residual Dimension Gathering to facilitate more data reuse, compute-saving Pyramidal Matrix Adaptation to exploit the inherent low-rank characteristics, and performance-boosting Butterfly Vector Swapping to circumvent all data shuffles. Comprehensive evaluations demonstrate that LoRAStencil address dimension residues effectively, which outperforms state-of-the-arts with up to a 2.16x speedup, offering promising advancements for efficient tensorized stencil computation on TCUs by Low-Rank Adaptation.

## 中文摘要

模板计算在众多科学与工业应用中起着关键作用，但其在张量核心单元（TCU）等专用硬件加速器上的高效执行仍是一项挑战。本文提出 LoRAStencil，一种新颖的模板计算系统，旨在通过低秩适配缓解 TCU 上的内存访问冗余。我们首先识别出 TCU 特有的一种更细微的冗余形式——维度残差（dimension residue）。随后，LoRAStencil 利用精心编排的数学变换将模板权重矩阵分解为更小的秩-1 矩阵，从而便于沿残差维度进行高效的数据收集。它包含三个关键组件：内存高效的残差维度收集（Residual Dimension Gathering），以促进更多数据复用；节省计算的锥形矩阵适配（Pyramidal Matrix Adaptation），以利用固有的低秩特性；以及提升性能的蝶形向量交换（Butterfly Vector Swapping），以规避所有数据混洗。综合评估表明，LoRAStencil 有效解决了维度残差问题，相比最先进方法最高取得 2.16× 的加速，通过低秩适配为 TCU 上高效的张量化模板计算提供了有前景的进展。

## 英文关键词

Stencil Computation, High Performance Computing, Matrix Multiplication, Tensor Cores, GPU

## 中文关键词

模板计算；高性能计算；矩阵乘法；张量核心；GPU

[返回 Matrix Computations on Tensor Cores](index.md) · [SC 2024 主页](../index.md)
