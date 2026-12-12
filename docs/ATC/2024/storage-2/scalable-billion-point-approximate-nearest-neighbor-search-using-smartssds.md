---
title: "Scalable Billion-point Approximate Nearest Neighbor Search Using SmartSSDs"
description: "ATC 2024 · Storage 2 · 使用 SmartSSD 的可扩展十亿点近似最近邻搜索"
tags:
  - "ATC2024"
  - "approximate nearest neighbor search"
  - "SmartSSD"
  - "near data processing"
---

# Scalable Billion-point Approximate Nearest Neighbor Search Using SmartSSDs

**中文标题：** 使用 SmartSSD 的可扩展十亿点近似最近邻搜索

**所属 Session：** [Storage 2](index.md) · [ATC 2024](../index.md)

**作者：** Bing Tian, Haikun Liu, Zhuohui Duan, Xiaofei Liao, Hai Jin, Yu Zhang

**来源：** ATC 2024，pp. 1135–1150；[官方页面](https://www.usenix.org/conference/atc24/presentation/tian)

## 英文摘要

Approximate nearest neighbor search (ANNS) in highdimensional vector spaces has become increasingly crucial in database and machine learning applications. Most previous ANNS algorithms require TB-scale memory to store indices of billion-scale datasets, making their deployment extremely expensive for high-performance search. The emerging SmartSSD technology offers an opportunity to achieve scalable ANNS via near data processing (NDP). However, there remain challenges to directly adopt existing ANNS algorithms on multiple SmartSSDs. In this paper, we present SmartANNS, a SmartSSDempowered billion-scale ANNS solution based on a hierarchical indexing methodology. We propose several novel designs to achieve near-linear scaling with multiple SmartSSDs. First, we propose a "host CPUs + SmartSSDs" cooperative architecduce data accesses and computations on SmartSSDs. Second, we propose dynamic task scheduling based on optimized data layout to achieve both load balancing and data reusing for multiple SmartSSDs. Third, we further propose a learning-based shard pruning algorithm to eliminate unnecessary computations on SmartSSDs. We implement SmartANNS using Samsung's commercial SmartSSDs. Experimental results show that SmartANNS can improve query per second (QPS) by up to 10.7× compared with the state-of-the-art SmartSSDbased ANNS solution–CSDANNS. Moreover, SmartANNS can achieve near-linear performance scalability for large-scale datasets using multiple SmartSSDs.

## 中文摘要

高维向量空间中的近似最近邻搜索（ANNS）在数据库与机器学习应用中正变得愈发关键。以往大多数 ANNS 算法需要 TB 级内存来存储十亿规模数据集的索引，这使得其部署对于高性能搜索而言极其昂贵。新兴的 SmartSSD 技术为通过近数据处理（NDP）实现可扩展的 ANNS 提供了机会。然而，要在多块 SmartSSD 上直接采用现有 ANNS 算法仍存在挑战。本文提出 SmartANNS，一种基于分层索引方法的、由 SmartSSD 赋能的十亿规模 ANNS 解决方案。我们提出了若干新颖设计，以在使用多块 SmartSSD 时实现近似线性扩展。第一，我们提出“主机 CPU + SmartSSD”的协同架构，将数据访问与计算分配到 SmartSSD 上。第二，我们提出基于优化数据布局的动态任务调度，为多块 SmartSSD 同时实现负载均衡与数据复用。第三，我们进一步提出基于学习的分片剪枝算法，以消除 SmartSSD 上不必要的计算。我们使用三星商用 SmartSSD 实现了 SmartANNS。实验结果表明，与最先进的基于 SmartSSD 的 ANNS 方案 CSDANNS 相比，SmartANNS 可将每秒查询数（QPS）最多提升 10.7×。此外，SmartANNS 在使用多块 SmartSSD 处理大规模数据集时能够实现近似线性的性能扩展。

## 英文关键词

approximate nearest neighbor search ; SmartSSD ; near data processing ; hierarchical indexing ; shard pruning

## 中文关键词

近似最近邻搜索；SmartSSD；近数据处理；分层索引；分片剪枝

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
