---
title: "SlimArchive: A Lightweight Architecture for Ethereum Archive Nodes"
description: "ATC 2024 · Potpourri · SlimArchive：面向以太坊归档节点的轻量级架构"
tags:
  - "ATC2024"
  - "Ethereum archive nodes"
  - "Merkle Patricia Trie"
  - "historical states"
---

# SlimArchive: A Lightweight Architecture for Ethereum Archive Nodes

**中文标题：** SlimArchive：面向以太坊归档节点的轻量级架构

**所属 Session：** [Potpourri](index.md) · [ATC 2024](../index.md)

**作者：** Hang Feng, Yufeng Hu, Yinghan Kou, Runhuai Li, Jianfeng Zhu, Lei Wu, Yajin Zhou

**来源：** ATC 2024，pp. 1257–1272；[官方页面](https://www.usenix.org/conference/atc24/presentation/feng-hang)

## 英文摘要

With the rapid development of Ethereum, archive nodes that record all historical states have become a critical component of the infrastructure. However, current archive nodes suffer enormous storage requirements and poor performance due to the inefficient authenticated Merkle Patricia Trie and coarse-grained state granularity. This paper presents a lightweight and high-performance architecture for Ethereum archive nodes to address the two limitations mentioned earlier. The core idea of our approach is to maintain compacted, flattened, and fine-grained (i.e., transaction-level) historical states by flattening the minimum state changes of each transaction required for the world state. Our method maintains an archive node with minimum storage requirements while providing high-performance state access. We have implemented a prototype system named SLIMARCHIVE for Ethereum. The evaluation results demonstrate that our approach reduces storage requirements by 98.1%, improves state access throughput by 19.0×, and speeds up transaction execution by an average of 1112.5×, compared to vanilla Geth.

## 中文摘要

随着以太坊的快速发展，记录所有历史状态的归档节点已成为关键的基础设施组件。然而，当前的归档节点由于低效的带认证 Merkle Patricia Trie 与粗粒度的状态粒度，面临巨大的存储需求与糟糕的性能。本文提出一种面向以太坊归档节点的轻量级高性能架构，以解决上述两点局限。我们方法的核心思想是：通过扁平化每笔交易为世界状态所需的最小状态变更，维护紧凑、扁平且细粒度（即交易级）的历史状态。我们的方法在保持最小存储需求的同时提供高性能的状态访问。我们实现了一个名为 SLIMARCHIVE 的以太坊原型系统。评估结果表明，与原生 Geth 相比，我们的方法将存储需求降低 98.1%，将状态访问吞吐提升 19.0×，并将交易执行平均加速 1112.5×。

## 英文关键词

Ethereum archive nodes ; Merkle Patricia Trie ; historical states ; state access throughput ; transaction-level state granularity

## 中文关键词

以太坊归档节点；Merkle Patricia Trie；历史状态；状态访问吞吐；交易级状态粒度

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
