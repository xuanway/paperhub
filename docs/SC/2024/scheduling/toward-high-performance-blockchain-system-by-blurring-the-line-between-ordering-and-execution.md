---
title: "Toward High-Performance Blockchain System by Blurring the Line between Ordering and Execution"
description: "SC 2024 · Scheduling · 通过模糊排序与执行之间的界限实现高性能区块链系统"
tags:
  - "SC2024"
  - "Distributed Computing"
  - "Middleware and System Software"
  - "Parallel Programming Methods, Models, Languages and Environments"
---

# Toward High-Performance Blockchain System by Blurring the Line between Ordering and Execution

**中文标题：** 通过模糊排序与执行之间的界限实现高性能区块链系统

**所属 Session：** [Scheduling](index.md) · [SC 2024](../index.md)

**作者：** Donghyeon Ryu, Chanik Park

**来源：** SC 2024，pp. 391–406；[DOI](https://doi.org/10.1109/SC41406.2024.00033)

## 英文摘要

The primary bottleneck of blockchain is shifting from consensus to execution due to recent advances in DAG-based consensus algorithms supporting over 100k TPS. Many blockchain systems segregate execution from ordering, missing the opportunity to harness potential parallelism in consensus-produced batches. In this paper, we propose a new deterministically orderable concurrency control algorithm, OptME, which improves the performance of execution phase by exploiting inherent parallelism among transactions. This algorithm analyzes transaction dependencies to extract parallelism, and determines the total order of transaction execution. OptME consists of three steps: (1) building a transaction dependency graph, (2) generating a parallel execution schedule, and (3) executing transactions based on the schedule. We employ several optimizations, including parallel dependency graph construction, early abort detection, and efficient reordering with an optimistic assumption. Our evaluation demonstrates that OptME achieves up to 350k TPS and outperforms a state-of-the-art concurrency control algorithm, even under high contention scenarios.

## 中文摘要

由于近期基于 DAG 的共识算法取得进展、可支持超过 10 万 TPS，区块链的主要瓶颈正从共识转向执行。许多区块链系统将执行与排序分离，错失了利用共识所产生批次中潜在并行性的机会。本文中，我们提出一种新的可确定性排序的并发控制算法 OptME，它通过挖掘事务之间的固有并行性来提升执行阶段的性能。该算法分析事务依赖关系以提取并行性，并确定事务执行的全序。OptME 包含三个步骤：（1）构建事务依赖图，（2）生成并行执行调度，（3）基于该调度执行事务。我们采用若干优化，包括并行依赖图构建、早失败检测以及基于乐观假设的高效重排序。我们的评估表明，OptME 最高可达 35 万 TPS，并且即使在高竞争场景下也优于最先进的并发控制算法。

## 英文关键词

Distributed databases, Blockchains, Smart contracts, Concurrency control, Scheduling algorithms

## 中文关键词

分布式数据库；区块链；智能合约；并发控制；调度算法

[返回 Scheduling](index.md) · [SC 2024 主页](../index.md)
