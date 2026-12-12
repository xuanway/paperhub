---
title: "inGRASS: Incremental Graph Spectral Sparsification via Low-Resistance-Diameter Decomposition"
description: "DAC 2024 · Analog Design Verification and Layout Synthesis Rethought · inGRASS：通过低电阻直径分解实现的增量图谱稀疏化"
tags:
  - "DAC2024"
  - "Spectral Graph Sparsification"
  - "Incremental Graph Update"
  - "Effective-Resistance Embedding"
---

# inGRASS: Incremental Graph Spectral Sparsification via Low-Resistance-Diameter Decomposition

**中文标题：** inGRASS：通过低电阻直径分解实现的增量图谱稀疏化

**所属 Session：** [Analog Design Verification and Layout Synthesis Rethought](index.md) · [DAC 2024](../index.md)

**作者：** Ali Aghdaei, Zhuo Feng

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a276；[DOI](https://doi.org/10.1145/3649329.3656520)

## 英文摘要

—This work presents inGRASS, a novel algorithm designed for incremental spectral sparsification of large undirected graphs. The proposed inGRASS algorithm is highly scalable and parallel-friendly, having a nearly-linear time complexity for the setup phase and the ability to update the spectral sparsifier in O(log N ) time for each incremental change made to the original graph with N nodes. A key component in the setup phase of inGRASS is a multilevel resistance embedding framework introduced for efficiently identifying spectrally-critical edges and effectively detecting redundant ones, which is achieved by decomposing the initial sparsifier into many node clusters with bounded effective-resistance diameters leveraging a lowresistance-diameter decomposition (LRD) scheme. The update phase of inGRASS exploits low-dimensional node embedding vectors for efficiently estimating the importance and uniqueness of each newly added edge. As demonstrated through extensive experiments, inGRASS achieves up to over 200× speedups while retaining comparable solution quality in incremental spectral sparsification of graphs obtained from various datasets, such as circuit simulations, finite element analysis, and social networks. I. I NTRODUCTION The graph-based analysis is a crucial technique that finds extensive application in various electronic design automation (EDA) problems like logic synthesis and verification, layout optimization, static timing analysis (STA), network partitioning/decomposition, circuit modeling, and simulation. For instance, spectrally-sparsified graphs allow for accelerating circuit simulations, performing vectorless integrity verification of power grids, and analyzing worst-case on-chip temperature distributions. In recent years, mathematics and theoretical computer science (TCS) researchers have extensively studied various research problems related to simplifying large graphs using spectral graph theory [1]–[3]. Specifically, recent research on spectral graph sparsification allows for the construction of much sparser subgraphs that can preserve important graph spectral (structural) properties like the first few eigenvalues and eigenvectors of the graph Laplacian. These findings have already led to the development of numerical and graph algorithms that can solve large sparse matrices and partial differential equations (PDEs) in nearly-linear time, as well as enable graph-based semi-supervised learning (SSL), computing the stationary distributions of Markov chains and personalized PageRank vectors, spectral graph partitioning and data clustering, max flow and multi-commodity flow of Fig. 1. The proposed inGRASS algorithm for incremental spectral sparsification. Given the initial input graph G(0) and its sparsifier H (0), inGRASS constructs the updated sparsifiers H (1), H(2), ··· with newly added edges. undirected graphs, and nearly-linear time circuit simulation and verification algorithms [2], [4]–[6]. However, there still remain grand challenges when adopting spectral sparsification algorithms to real-world EDA applications: existing spectral sparsification methods can not efficiently update the sparsified graph when only incremental changes are made to the original input graph [5], [7]–[10]. For example, when a power grid network has been updated with a few additional metal wires connected to the system, traditional spectral sparsification methods (e.g. GRASS [7], feGRASS [8]) must recompute the sparsifier from scratch, imposing a significant overhead during the chip optimization procedure. While dynamic algorithms for spectral graph sparsification have been recently studied to handle streaming edge insertions/deletions [11], [12], it remains unclear if such theoretical results would allow for practically efficient implementations. To address the aforementioned limitations, this work presents a highly-efficient algorithmic framework (inGRASS) for incremental spectral graph sparsification (as shown in Fig. 1). A key component of inGRASS is an efficient effectiveresistance embedding scheme in the setup phase, which leverages low-resistance-diameter (LRD) decomposition to partition the original sparsifier into multiple node clusters with bounded resistance diameters. We show that by exploitingDAC '24, June 23–27, 2024, San Francisco, CA, USA © 2024 Copyright is held by the owner/author(s). Publication rights licensed to ACM. ACM 979-8-4007-0601-1/24/06… https://doi.org/10.1145/3649329.3656520 Permission to make digital or hard copies of all or part of this work for personal or classroom use is granted without fee provided that copies are not made or distributed for profit or commercial advantage and that copies bear this notice and the full citation on the first page. Copyrights for third-party components of this work must be honored. For all other uses, contact the Owner/Author.

## 中文摘要

本工作提出 inGRASS，一种面向大型无向图增量谱稀疏化的新颖算法。所提 inGRASS 算法具有高度可扩展性与并行友好性，其建立阶段具有近线性的时间复杂度，并且对于对具有 N 个节点的原始图所做的每次增量变化，能够在 O(log N ) 时间内更新谱稀疏化器（spectral sparsifier）。inGRASS 建立阶段的关键组成部分是一个多层级电阻嵌入框架，用于高效识别谱关键边并有效检测冗余边，其实现方式是利用低电阻直径分解（low-resistance-diameter decomposition，LRD）方案将初始稀疏化器分解为许多具有有界有效电阻直径的节点簇。inGRASS 的更新阶段利用低维节点嵌入向量，高效估计每条新加入边的重要性与独特性。如大量实验所证明的，对来自电路仿真、有限元分析和社交网络等各种数据集所获得的图进行增量谱稀疏化时，inGRASS 在保持相当解质量的同时实现了最高超过 200× 的加速。一、引言 基于图的分析是一项关键技术，在诸如逻辑综合与验证、布局优化、静态时序分析（STA）、网络划分/分解、电路建模与仿真等各种电子设计自动化（EDA）问题中得到广泛应用。例如，经谱稀疏化的图可用于加速电路仿真、执行电网的无向量完整性验证，以及分析最坏情况下的片上温度分布。近年来，数学与理论计算机科学（TCS）领域的研究者广泛研究了利用谱图理论简化大型图的各种研究问题 [1]–[3]。具体而言，近期关于谱图稀疏化的研究使得可以构造更为稀疏的子图，同时保留重要的图谱（结构）性质，例如图拉普拉斯矩阵的前几个特征值与特征向量。这些发现已促进了数值与图算法的发展，使其能够在近线性时间内求解大型稀疏矩阵与偏微分方程（PDEs），并实现了基于图的半监督学习（SSL）、马尔可夫链平稳分布与个性化 PageRank 向量的计算、谱图划分与数据聚类、无向图的最大流与多商品流，以及近线性时间的电路仿真与验证算法 [2]、[4]–[6]。然而，将谱稀疏化算法应用于真实世界 EDA 应用时仍存在重大挑战：当仅对原始输入图做增量变化时，现有的谱稀疏化方法无法高效更新稀疏化后的图 [5]、[7]–[10]。例如，当一个电网网络因新增少量连接到系统的金属导线而更新后，传统的谱稀疏化方法（如 GRASS [7]、feGRASS [8]）必须从头重新计算稀疏化器，这在芯片优化过程中造成显著开销。尽管近期已有针对流式边插入/删除的谱图稀疏化动态算法研究 [11]、[12]，但这些理论结果能否实现实际高效的实现仍不清楚。为解决上述局限，本工作提出一个用于增量谱图稀疏化的高效算法框架（inGRASS）（如图 1 所示）。inGRASS 的关键组成部分是建立阶段中一种高效的有效电阻嵌入方案，它利用低电阻直径（LRD）分解将原始稀疏化器划分为多个具有有界电阻直径的节点簇。我们证明，通过利用该分解……

## 英文关键词

Spectral Graph Sparsification ; Incremental Graph Update ; Effective-Resistance Embedding ; Low-Resistance-Diameter Decomposition ; Parallel-Friendly Algorithm

## 中文关键词

谱图稀疏化；增量图更新；有效电阻嵌入；低电阻直径分解；并行友好算法

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
