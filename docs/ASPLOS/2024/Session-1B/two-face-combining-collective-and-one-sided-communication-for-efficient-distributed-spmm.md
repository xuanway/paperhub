---
title: "Two-Face: Combining Collective and One-Sided Communication for Efficient Distributed SpMM"
description: "ASPLOS 2024 · Session 1B · Two-Face：结合集合通信与单边通信实现高效的分布式 SpMM"
tags:
  - "ASPLOS2024"
  - "High-performance computing"
  - "distributed algorithms"
  - "sparse matrices"
---

# Two-Face: Combining Collective and One-Sided Communication for Efficient Distributed SpMM

**中文标题：** Two-Face：结合集合通信与单边通信实现高效的分布式 SpMM

**所属 Session：** [Session 1B](index.md) · [ASPLOS 2024](../index.md)

**作者：** Charles Block, Gerasimos Gerogiannis, Charith Mendis, Ariful Azad, Josep Torrellas

**来源：** ASPLOS 2024 第 2 卷，pp. 1200–1217；[DOI](https://doi.org/10.1145/3620665.3640427)

## 英文摘要

Sparse matrix dense matrix multiplication (SpMM) is commonly used in applications ranging from scientific computing to graph neural networks. Typically, when SpMM is executed in a distributed platform, communication costs dominate. Such costs depend on how communication is scheduled. If it is scheduled in a sparsity-unaware manner, such as with collectives, execution is often inefficient due to unnecessary data transfers. On the other hand, if communication is scheduled in a fine-grained sparsity-aware manner, communicating only the necessary data, execution can also be inefficient due to high software overhead. We observe that individual sparse matrices often contain regions that are denser and regions that are sparser. Based on this observation, we develop a model that partitions communication into sparsity-unaware and sparsity-aware components. Leveraging the partition, we develop a new algorithm that performs collective communication for the denser regions, and fine-grained, one-sided communication for the sparser regions. We call the algorithm Two-Face. We show that Two-Face attains an average speedup of 2.11x over prior work when evaluated on a 4096-core supercomputer. Additionally, Two-Face scales well with the machine size.

## 中文摘要

稀疏矩阵乘稠密矩阵（SpMM）常用于从科学计算到图神经网络的各种应用。通常，当 SpMM 在分布式平台上执行时，通信开销占主导。这类开销取决于通信是如何被调度的。如果以稀疏性无关的方式（例如使用集合通信）调度，执行往往因不必要的数据传输而低效。另一方面，如果以细粒度、稀疏性感知的方式调度，仅通信必要的数据，执行也可能因高昂的软件开销而低效。我们观察到单个稀疏矩阵往往同时包含较稠密的区域和较稀疏的区域。基于这一观察，我们建立了一个模型，将通信划分为稀疏性无关与稀疏性感知两个组成部分。利用该划分，我们开发了一种新算法，对较稠密的区域执行集合通信，对较稀疏的区域执行细粒度的单边通信。我们将该算法称为 Two-Face。我们表明，在 4096 核超级计算机上评估时，Two-Face 相比先前工作平均获得 2.11x 的加速。此外，Two-Face 随机器规模扩展良好。

## 英文关键词

High-performance computing ; distributed algorithms ; sparse matrices ; SpMM

## 中文关键词

高性能计算；分布式算法；稀疏矩阵；SpMM

[返回 Session 1B](index.md) · [ASPLOS 2024 主页](../index.md)