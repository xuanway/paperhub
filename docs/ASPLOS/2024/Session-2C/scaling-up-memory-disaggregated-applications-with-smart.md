---
title: "Scaling Up Memory Disaggregated Applications with SMART"
description: "ASPLOS 2024 · Session 2C · 用 SMART 扩展内存解耦应用"
tags:
  - "ASPLOS2024"
  - "Disaggregated memory"
  - "One-sided RDMA"
  - "Scale-up"
---

# Scaling Up Memory Disaggregated Applications with SMART

**中文标题：** 用 SMART 扩展内存解耦应用

**所属 Session：** [Session 2C](index.md) · [ASPLOS 2024](../index.md)

**作者：** Feng Ren, Mingxing Zhang, Kang Chen, Huaxia Xia, Zuoning Chen, Yongwei Wu

**来源：** ASPLOS 2024 第 1 卷，pp. 351–367；[DOI](https://doi.org/10.1145/3617232.3624857)

## 英文摘要

Recent developments in RDMA networks are leading to the trend of memory disaggregation. However, the performance of each compute node is still limited by the network, especially when it needs to perform a large number of concurrent fine-grained remote accesses. According to our evaluations, existing IOPS-bound disaggregated applications do not scale well beyond 32 cores, and therefore do not take full advantage of today’s many-core machines. After an in-depth analysis of the internal architecture of RNIC, we found three major scale-up bottlenecks that limit the throughput of today’s disaggregated applications: (1) implicit contention of doorbell registers, (2) cache trashing caused by excessive outstanding work requests, and (3) wasted IOPS from unsuccessful CAS retries. However, the solutions to these problems involve many low-level details that are not familiar to application developers. To ease the burden on developers, we propose Smart, an RDMA programming framework that hides the above details by providing an interface similar to one-sided RDMA verbs. We take 44 and 16 lines of code to refactor the state-of-the-art disaggregated hash table (RACE) and persistent transaction processing system (FORD) with Smart, improving their throughput by up to 132.4× and 5.2×, respectively. We have also refactored Sherman (a recent disaggregated B+ Tree) with Smart and an additional speculative lookup optimization (48 lines of code changed), which changes its memory access pattern from bandwidth-bound to IOPS-bound and leads to a speedup of 2.0×. Smart is publicly available at https://github.com/madsys-dev/smart.

## 中文摘要

RDMA 网络的最新发展正推动内存解耦的趋势。然而，每个计算节点的性能仍受网络限制，尤其是在需要执行大量并发细粒度远程访问时。根据我们的评估，现有受 IOPS 约束的解耦应用在超过 32 核时扩展性不佳，因而无法充分利用当今的多核机器。在深入分析 RNIC 的内部架构之后，我们发现了限制当今解耦应用吞吐的三个主要扩展瓶颈：（1）doorbell 寄存器的隐式争用，（2）过多未完成工作请求导致的缓存颠簸，以及（3）失败的 CAS 重试所浪费的 IOPS。然而，这些问题的解决方案涉及许多应用开发者并不熟悉的底层细节。为减轻开发者负担，我们提出 Smart，一个 RDMA 编程框架，通过提供类似单边 RDMA 动词的接口来隐藏上述细节。我们用 44 行和 16 行代码，借助 Smart 重构了最先进的解耦哈希表（RACE）和持久事务处理系统（FORD），使其吞吐分别提升最高 132.4× 和 5.2×。我们还使用 Smart 以及一个额外的推测性查找优化（改动了 48 行代码）重构了 Sherman（一个近期的解耦 B+ 树），将其内存访问模式从带宽受限转变为 IOPS 受限，并带来 2.0× 的加速。Smart 已在 https://github.com/madsys-dev/smart 公开。

## 英文关键词

Disaggregated memory ; One-sided RDMA ; Scale-up

## 中文关键词

解耦内存；单边 RDMA；扩展

[返回 Session 2C](index.md) · [ASPLOS 2024 主页](../index.md)