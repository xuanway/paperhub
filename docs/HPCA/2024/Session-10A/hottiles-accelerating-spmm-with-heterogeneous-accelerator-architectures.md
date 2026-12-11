---
title: "HotTiles: Accelerating SpMM with Heterogeneous Accelerator Architectures"
description: "HPCA 2024 · Accelerator"
tags:
  - "HPCA2024"
  - "Accelerator"
---

# HotTiles: Accelerating SpMM with Heterogeneous Accelerator Architectures

**作者：** Gerasimos Gerogiannis（Intel Corporation / University of Illinois at Urbana-Champaign）；Sriram Aananthakrishnan, Ibrahim Hur（Intel Corporation）；Josep Torrellas（University of Illinois at Urbana-Champaign）

**会议：** HPCA 2024，pp. 1024–1039；[DOI](https://doi.org/10.1109/HPCA57654.2024.00081)

---

## 中文标题

HotTiles：以异构加速器架构加速 SpMM

## 英文摘要

Sparse Matrix Dense Matrix Multiplication (SpMM) is an important kernel with application across a wide range of domains, including machine learning and linear algebra solvers. In many sparse matrices, the pattern of nonzeros is nonuniform: nonzeros form dense and sparse regions, rather than being uniformly distributed across the whole matrix. We refer to this property as Intra-Matrix Heterogeneity (IMH). Currently, SpMM accelerator designs do not leverage this heterogeneity. They employ the same processing elements (PEs) for all the regions of a sparse matrix, resulting in suboptimal acceleration. To address this limitation, we utilize heterogeneous SpMM accelerator architectures, which include different types of PEs to exploit IMH. We develop an analytical modeling framework to predict the performance of different types of accelerator PEs taking into account IMH. Furthermore, we present a heuristic for partitioning sparse matrices among heterogeneous PEs. We call our matrix modeling and partitioning method HotTiles. To evaluate HotTiles, we simulate three different heterogeneous architectures. Each one consists of two types of workers (i.e., PEs): one suited for compute-bound denser regions (Hot Worker) and one for memory-bound sparser regions (Cold Worker). Our results show that exploiting IMH with HotTiles is very effective. Depending on the architecture, heterogeneous execution with HotTiles outperforms homogeneous execution using only hot or only cold workers by 9.2-16.8× and 1.4-3.7×, respectively. In addition, HotTiles outperforms the best worker type used on a per-matrix basis by 1.3-2.5×. Finally, HotTiles outperforms an IMH-unaware heterogeneous execution strategy by 1.4-2.2×.

## 中文摘要

稀疏矩阵乘稠密矩阵（SpMM）是一个重要内核，广泛应用于机器学习与线性方程求解器等领域。在许多稀疏矩阵中，非零元分布并不均匀：非零元会形成稠密区与稀疏区，而非均匀分布在整个矩阵中。我们把这一性质称为矩阵内异质性（Intra-Matrix Heterogeneity，IMH）。目前，SpMM 加速器设计并未利用这种异质性——它们对稀疏矩阵的所有区域采用相同的处理单元（PE），导致加速效果次优。为克服这一局限，我们采用异构 SpMM 加速器架构，即包含不同类型 PE 以利用 IMH。我们开发了一个分析建模框架，可在考虑 IMH 的前提下预测不同类型加速器 PE 的性能。此外，我们提出一种在异构 PE 之间划分稀疏矩阵的启发式方法。我们将这套矩阵建模与划分方法称为 HotTiles。为评估 HotTiles，我们模拟了三种不同的异构架构，每种都由两类工作单元（即 PE）构成：一类适合计算受限的稠密区域（Hot Worker），一类适合访存受限的稀疏区域（Cold Worker）。结果表明，用 HotTiles 利用 IMH 非常有效：依架构不同，采用 HotTiles 的异构执行相比仅用 hot worker 或仅用 cold worker 的同构执行分别快 9.2–16.8× 与 1.4–3.7×。此外，HotTiles 相比按矩阵逐一选用最佳工作单元类型的方案快 1.3–2.5×。最后，HotTiles 相比未考虑 IMH 的异构执行策略快 1.4–2.2×。

## 英文关键词

SpMM; intra-matrix heterogeneity; heterogeneous accelerator; partitioning; sparse matrix

## 中文关键词

SpMM；矩阵内异质性；异构加速器；划分；稀疏矩阵

[返回 Session 10A](index.md) · [HPCA 2024 主页](../index.md)
