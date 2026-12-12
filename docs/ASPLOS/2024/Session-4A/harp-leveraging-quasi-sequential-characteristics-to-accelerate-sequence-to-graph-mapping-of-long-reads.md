---
title: "Harp: Leveraging Quasi-Sequential Characteristics to Accelerate Sequence-to-Graph Mapping of Long Reads"
description: "ASPLOS 2024 · Session 4A · Harp：利用准顺序特性加速长读段的序列到图映射"
tags:
  - "ASPLOS2024"
  - "Hardware Accelerator"
  - "Algorithm-Hardware CoDesign"
  - "Genomics"
---

# Harp: Leveraging Quasi-Sequential Characteristics to Accelerate Sequence-to-Graph Mapping of Long Reads

**中文标题：** Harp：利用准顺序特性加速长读段的序列到图映射

**所属 Session：** [Session 4A](index.md) · [ASPLOS 2024](../index.md)

**作者：** Yichi Zhang, Dibei Chen, Gang Zeng, Jianfeng Zhu, Zhaoshi Li, Longlong Chen, Shaojun Wei, Leibo Liu

**来源：** ASPLOS 2024 第 3 卷，pp. 512–527；[DOI](https://doi.org/10.1145/3620666.3651331)

## 英文摘要

Read mapping is a crucial task in computational genomics. Recently, there has been a significant paradigm shift from sequence-to-sequence mapping (S2S) to sequence-to-graph mapping (S2G). The S2G mapping incurs high graph processing overheads and leads to an unnoticed shift of performance hotspots. This presents a substantial challenge to current software implementations and hardware accelerators. This paper introduces Harp, a novel S2G mapping acceleration system. Harp leverages the structural similarities between genome graphs and sequences, significantly reducing graph processing overhead by exploiting their quasisequential characteristic. The Harp accelerator is co-designed with two main algorithmic components: (1) HarpTree, a compact data structure that explicitly reveals the quasi-sequential characteristic, enabling simplifications of graph processing algorithms in S2G mapping, and (2) HarpExt, a multi-stage seed-extension algorithm that mitigates graph operation overhead while maintaining the sight of S2G mapping. Harp achieves an average 140× speedup over the latest S2G mapping software and outperforms the state-of-the-art S2G accelerator by 23.6× while reducing the chip area by 72% in S2G mapping of long reads.

## 中文摘要

读段映射是计算基因组学中的关键任务。近来，从序列到序列映射（S2S）到序列到图映射（S2G）出现了显著的范式转变。S2G 映射带来很高的图处理开销，并导致性能热点发生不易察觉的转移。这对当前的软件实现与硬件加速器构成了重大挑战。本文介绍 Harp，一个新颖的 S2G 映射加速系统。Harp 利用基因组图与序列之间的结构相似性，通过发掘它们的准顺序（quasi-sequential）特性显著降低图处理开销。Harp 加速器与两个主要算法组件协同设计：（1）HarpTree，一种紧凑的数据结构，显式揭示准顺序特性，使得能够简化 S2G 映射中的图处理算法；（2）HarpExt，一种多阶段种子扩展算法，在保持 S2G 映射视野的同时缓解图操作开销。在长读段的 S2G 映射中，Harp 相比最新的 S2G 映射软件平均取得 140× 加速，并比最先进的 S2G 加速器优 23.6×，同时将芯片面积减少 72%。

## 英文关键词

Hardware Accelerator ; Algorithm-Hardware CoDesign ; Genomics ; Pangenome Analysis ; Genome Graph ; Read Mapping ; Co-Linear Chaining

## 中文关键词

硬件加速器；算法-硬件协同设计；基因组学；泛基因组分析；基因组图；读段映射；共线链接

[返回 Session 4A](index.md) · [ASPLOS 2024 主页](../index.md)