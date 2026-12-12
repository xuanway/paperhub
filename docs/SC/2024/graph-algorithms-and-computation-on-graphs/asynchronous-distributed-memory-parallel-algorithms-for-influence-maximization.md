---
title: "Asynchronous Distributed-Memory Parallel Algorithms for Influence Maximization"
description: "SC 2024 · Graph Algorithms and Computation on Graphs · 面向影响力最大化的异步分布式内存并行算法"
tags:
  - "SC2024"
  - "Accelerators"
  - "Algorithms"
  - "Data Movement and Memory"
---

# Asynchronous Distributed-Memory Parallel Algorithms for Influence Maximization

**中文标题：** 面向影响力最大化的异步分布式内存并行算法

**所属 Session：** [Graph Algorithms and Computation on Graphs](index.md) · [SC 2024](../index.md)

**作者：** Shubhendra P. Singhal, Souvadra Hati, Jeffrey Young, Vivek Sarkar, Akihiro Hayashi, Richard Vuduc

**来源：** SC 2024，pp. 1630–1648；[DOI](https://doi.org/10.1109/SC41406.2024.00108)

## 英文摘要

Influence maximization (IM) is the problem of finding the k most influential nodes in a graph. We propose distributed-memory parallel algorithms for the two main kernels of a state-of-the-art implementation of one IM algorithm, influence maximization via martingales (IMM). The baseline relies on a bulk-synchronous parallel approach and uses replication to reduce communication and achieve approximate load balance, at the cost of synchronization and high memory requirements. By contrast, our method fully distributes the data, thereby improving memory scalability, and uses fine-grained asynchronous parallelism to improve network utilization and the cost of doing more communication. We show our design and implementation can achieve up to 29.6× speedup over the MPI-based state-of-the-art on synthetic and real-world network graphs. Moreover, ours is the first implementation that can run IMM to find influencers in the ‘twitter’ graph (41M nodes and 1.4B edges) in 200 seconds using 8K CPU cores of NERSC Perlmutter supercomputer.

## 中文摘要

影响力最大化（IM）是寻找图中 k 个最具影响力节点的问题。我们针对一种最先进的 IM 算法实现——基于鞅的影响力最大化（IMM）——的两个主要内核，提出了分布式内存并行算法。基线采用批量同步并行方法，并使用复制来减少通信并实现近似负载均衡，代价是同步开销和高内存需求。相比之下，我们的方法完全分布数据，从而提升内存可扩展性，并使用细粒度异步并行来提高网络利用率并降低进行更多通信的成本。我们展示了我们的设计与实现在合成网络图和真实网络图上相比基于 MPI 的最先进方案可实现高达 29.6× 的加速。此外，我们是首个能够运行 IMM、在 NERSC Perlmutter 超级计算机的 8K 个 CPU 核心上用 200 秒在 ‘twitter’ 图（4100 万节点、14 亿条边）上找出影响力节点的实现。

## 英文关键词

Influence maximization, FA-BSP, PGAS, IMM

## 中文关键词

影响力最大化；FA-BSP；PGAS；IMM

[返回 Graph Algorithms and Computation on Graphs](index.md) · [SC 2024 主页](../index.md)
