---
title: "Data Motion Acceleration: Chaining Cross-Domain Multi Accelerators"
description: "HPCA 2024 · Accelerator"
tags:
  - "HPCA2024"
  - "Accelerator"
---

# Data Motion Acceleration: Chaining Cross-Domain Multi Accelerators

**作者：** Shu-Ting Wang, Hanyang Xu, Rohan Mahapatra, Byung Hoon Ahn, Soroush Ghodrati, Hadi Esmaeilzadeh（University of California San Diego）；Amin Mamandipoor, Mohammad Alian（University of Kansas）；Krishnan Kailas（IBM Research）

**会议：** HPCA 2024，pp. 1040–1059；[DOI](https://doi.org/10.1109/HPCA57654.2024.00083)

---

## 中文标题

数据搬运加速：串联跨域多加速器

## 英文摘要

There has been an arms race for devising accelerators for deep learning in recent years. However, real-world applications are not only neural networks but often span across multiple domains, e.g., database queries, compression, encryption, video coding, signal processing, and traditional machine learning, which may or may not contain deep learning. The sole focus on this single domain is sub-optimal as it misses the potential to proliferate and promote cross-domain multi-acceleration as there is an opportunity to harness the power of chaining heterogeneous Domain-Specific Architectures (DSAs) in modern datacenter applications. However, there is a catch as the data motion overhead can outweigh the benefits from all these chained heterogeneous accelerators. We dub the data restructuring and communication overhead of executing a single application using a chain of accelerators as the data motion overhead. In a stark contrast with most works on DSAs that deal with accelerating compute kernels, this work focuses on accelerating data motion within a chain of heterogeneous DSAs in a multi-accelerator datacenter. To that end, this paper introduces Data Motion Acceleration (DMX) for (1) reducing data movement, (2) accelerating data restructuring, and (3) enabling interoperability between heterogeneous accelerators from different domains through a cross-stack hardware-software solution. The results with five end-to-end applications show that utilizing DMX offers up to 8.2×, 13.6×, and 5.2× improvement in latency, throughput, and energy efficiency in a multi-accelerator system, respectively.

## 中文摘要

近年来，为深度学习设计加速器出现了一场军备竞赛。然而，真实应用并不只有神经网络，往往横跨多个领域，例如数据库查询、压缩、加密、视频编码、信号处理与传统机器学习，其中可能包含也可能不包含深度学习。仅聚焦单一领域是次优的，因为这错失了推广与促进跨域多加速的机会——现代数据中心应用中有机会借助串联异构领域专用架构（DSA）的力量。但其中有个陷阱：数据搬运开销可能超过所有这些被串联的异构加速器所带来的收益。我们把使用一串加速器执行单个应用时的数据重构与通信开销称为"数据搬运开销"。与大多数着眼于加速计算内核的 DSA 工作形成鲜明对照，本工作聚焦于加速多加速器数据中心内异构 DSA 链中的数据搬运。为此，本文提出数据搬运加速（Data Motion Acceleration，DMX），通过一套跨栈软硬件方案实现三件事：（1）减少数据移动；（2）加速数据重构；（3）使来自不同领域的异构加速器之间能够互操作。在五个端到端应用上的结果表明，采用 DMX 可为多加速器系统在时延、吞吐与能效上分别带来最高 8.2×、13.6× 与 5.2× 的提升。

## 英文关键词

data motion; domain-specific architecture; accelerator chaining; data restructuring; heterogeneous computing

## 中文关键词

数据搬运；领域专用架构；加速器串联；数据重构；异构计算

[返回 Session 10A](index.md) · [HPCA 2024 主页](../index.md)
