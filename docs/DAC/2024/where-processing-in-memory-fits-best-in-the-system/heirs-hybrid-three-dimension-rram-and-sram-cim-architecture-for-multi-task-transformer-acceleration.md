---
title: "HEIRS: Hybrid Three-Dimension RRAM-and-SRAM-CIM Architecture for Multi-task Transformer Acceleration"
description: "DAC 2024 · Where Processing-in-Memory Fits Best in the System · HEIRS：面向多任务 Transformer 加速的 RRAM 与 SRAM 混合三维 CIM 架构"
tags:
  - "DAC2024"
  - "RRAM-CIM"
  - "SRAM-CIM"
  - "Hybrid"
---

# HEIRS: Hybrid Three-Dimension RRAM-and-SRAM-CIM Architecture for Multi-task Transformer Acceleration

**中文标题：** HEIRS：面向多任务 Transformer 加速的 RRAM 与 SRAM 混合三维 CIM 架构

**所属 Session：** [Where Processing-in-Memory Fits Best in the System](index.md) · [DAC 2024](../index.md)

**作者：** Liukai Xu, Shuai Yuan, Dengfeng Wang, Yiming Chen, Xueqing Li, Yanan Sun

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a266；[DOI](https://doi.org/10.1145/3649329.3657327)

## 英文摘要

Large-scale transformer with millions of weights achieves great success in multiple natural language processing (NLP) tasks. To release the memory bottleneck of multi-task model deployment, transfer learning tunes part of weights with shared parameters among tasks. Moreover, computing-in-memory (CIM) emerges as an efficient solution for neural network acceleration. With higher storage density, RRAM-CIM can store the large-scale model without costly weight loading, compared with another mainstream SRAM-CIM. However, the RRAM rewrite for tuned and dynamic weight matrix-vector-multiplication (MVM) in transformers requires high-cost RRAM writing in RRAM-CIM. Current hybrid CIM can compensate for the weakness of RRAM-CIM by adding SRAM-CIM with independent MVM. However, the tuned weights in transfer learning cannot be implemented due to the demand for the cooperative addition of MVM results from both shared and tuned weights. In this paper, a hybrid three-dimension RRAM-CIM and SRAM-CIM architecture (HEIRS) is proposed for multi-task transformer acceleration, with monolithically 3D integration of high-density RRAM-CIM and high-performance SRAM-CIM. The 3D RRAM-CIM with ultra-high density stores the whole model with mitigated off-chip weight loading. The SRAM-CIM is employed for efficiently performing dynamic weight MVM without RRAM rewrite. Moreover, a novel hybrid-CIM paradigm is proposed with an input selective adder tree, to support cooperative addition in transfer learning. Experiments show that, compared with RRAM-CIM and SRAM-CIM, the proposed HEIRS improves the energy efficiency by up to 7.83x and 2.29x on BERT, respectively. Meanwhile, the latency is also reduced by up to 85.5% and the storage density is enhanced by 7.2x, compared to RRAM-CIM.

## 中文摘要

拥有数百万权重的超大规模 Transformer 在多项自然语言处理（NLP）任务中取得了巨大成功。为缓解多任务模型部署的内存瓶颈，迁移学习只调优部分权重，而各任务共享其余参数。此外，存内计算（computing-in-memory，CIM）已成为神经网络加速的高效解决方案。与另一种主流的 SRAM-CIM 相比，具有更高存储密度的 RRAM-CIM 无需代价高昂的权重加载即可存储大规模模型。然而，在 RRAM-CIM 中，针对 Transformer 中被调优的权重以及动态权重矩阵向量乘法（matrix-vector-multiplication，MVM）所进行的 RRAM 重写需要高成本的 RRAM 写入。当前的混合 CIM 通过增加具备独立 MVM 能力的 SRAM-CIM 来弥补 RRAM-CIM 的不足，但由于迁移学习中共享权重与调优权重的 MVM 结果需要协同相加，被调优的权重无法由此实现。本文提出了一种面向多任务 Transformer 加速的 RRAM-CIM 与 SRAM-CIM 混合三维架构（HEIRS），将高密度 RRAM-CIM 与高性能 SRAM-CIM 进行单片三维集成。超高密度的三维 RRAM-CIM 存储整个模型，缓解了片外权重加载；SRAM-CIM 则用于高效执行动态权重的 MVM，而无需重写 RRAM。此外，我们提出了一种新颖的混合 CIM 范式，配有输入选择性加法树（input selective adder tree），以支持迁移学习中的协同相加。实验表明，与 RRAM-CIM 和 SRAM-CIM 相比，所提出的 HEIRS 在 BERT 上分别将能效提升最高达 7.83x 和 2.29x。同时，与 RRAM-CIM 相比，延迟最高降低 85.5%，存储密度提升 7.2x。

## 英文关键词

RRAM-CIM ; SRAM-CIM ; Hybrid ; Three-dimension ; Transformer

## 中文关键词

RRAM-CIM；SRAM-CIM；混合架构；三维集成；Transformer

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
