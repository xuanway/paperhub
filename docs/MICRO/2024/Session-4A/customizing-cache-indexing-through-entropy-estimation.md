---
title: "Customizing Cache Indexing through Entropy Estimation"
description: "MICRO 2024 · Session 4A · 通过熵估计定制缓存索引"
tags:
  - "MICRO2024"
  - "Last Level Cache"
  - "Cache Indexing"
  - "Entropy"
---

# Customizing Cache Indexing through Entropy Estimation

**中文标题：** 通过熵估计定制缓存索引

**所属 Session：** [Session 4A](index.md) · [MICRO 2024](../index.md)

**作者：** Kevin Weston, Avery Johnson, Vahid Janfaza, Farabi Mahmud, Abdullah Muzahid

**来源：** MICRO 2024，pp. 451–463；[DOI](https://doi.org/10.1109/MICRO61859.2024.00041)

## 英文摘要

Modern computers heavily rely on caches as one of the means to achieve higher performance. As a result, cache management has been the topic of extensive research. Compared to cache replacement and prefetching, cache indexing has received far less interest over the years. Being in the critical path, a good cache index function must exhibit a high performance while having a minimal computational delay. Previous indexing schemes fall short of these requirements, having either moderate performance or a prohibitively expensive delay. We propose ENTROPYINDEX, an entropy-based cache indexing scheme that can deliver superior performance while maintaining a minimal computational cost. ENTROPYINDEX is based on the idea of constructing the index function dynamically at runtime using the address bits with the highest entropy (randomness) to maximize the balance of the cache access distribution. The entropy of the address bits is measured by determining which bits change between two subsequent cache misses. ENTROPYINDEX periodically compares the entropy of different bits and selects the ones that change the most. This dynamic selection scheme allows ENTROPYINDEX to adapt to different types of applications. Our experimental results show that ENTROPYINDEX outperforms previous indexing schemes both with and without hardware prefetching. For SPEC 2006, SPEC 2017, PARSEC 3.0 and GAP benchmarks without prefetching, ENTROPYINDEX delivers a geometric mean IPC improvement of 3.39% (with the highest being 52.2%), compared to a 1.74% improvement of the state-of-the-art index function (PRIME) and a 1.76% improvement of a commercialized indexing scheme (XORHASH) over the baseline power-of-two modulo scheme. With prefetching, ENTROPYINDEX is the only indexing scheme with a substantial performance gain of 1.42% (with the highest being 30.1%), compared to a 0.41% improvement of PRIME and a 0.49% improvement of XORHASH over the same baseline. For non-uniform applications and no-prefetching, ENTROPYINDEX gives an IPC speed up of 5.58%, compared to a 2.26% speed up of PRIME and a 2.23% speed up of XORHASH. For non-uniform applications with prefetching, the IPC speed up of ENTROPYINDEX is 2.08%, compared to a 0.35% speed up of PRIME and a 0.53% speed up of XORHASH. For CVP workloads without prefetching, ENTROPYINDEX delivers a speed up of 3.04% over the baseline compared to a 1.52% of PRIME and a 2.04% of XORHASH. For CVP workloads with prefetching, ENTROPYINDEX improves the IPC by 1.60%, compared to 0.63% of PRIME and 1.07% of XORHASH.

## 中文摘要

现代计算机高度依赖缓存作为提升性能的手段之一，因此缓存管理一直是广泛研究的主题。相较缓存替换与预取，缓存索引多年来受到的关注少得多。由于处于关键路径上，良好的缓存索引函数必须兼具高性能与尽可能小的计算延迟。此前的索引方案难以满足这些要求，或性能平平，或延迟高得不可接受。我们提出 ENTROPYINDEX，一种基于熵的缓存索引方案，能在保持极低计算开销的同时提供更优性能。ENTROPYINDEX 的核心思想是在运行时动态构造索引函数，选用熵（随机性）最高的地址位，以最大化缓存访问分布的均衡性。地址位的熵通过判断两次相邻缓存缺失之间哪些位发生变化来度量；ENTROPYINDEX 周期性比较不同位的熵并选择变化最大的位。这种动态选择机制使 ENTROPYINDEX 能够适应不同类型的应用。实验结果表明，无论是否启用硬件预取，ENTROPYINDEX 都优于此前的索引方案。在无预取的 SPEC 2006、SPEC 2017、PARSEC 3.0 与 GAP 基准上，ENTROPYINDEX 取得 3.39% 的几何平均 IPC 提升（最高 52.2%），而最先进的索引函数 PRIME 提升 1.74%、已商用的索引方案 XORHASH 相比基准的二的幂取模方案提升 1.76%。在启用预取时，ENTROPYINDEX 是唯一取得实质性能收益（1.42%，最高 30.1%）的索引方案，而 PRIME 与 XORHASH 在同一基准上分别仅提升 0.41% 与 0.49%。对于非均匀应用且无预取的情形，ENTROPYINDEX 的 IPC 加速为 5.58%，PRIME 与 XORHASH 分别为 2.26% 与 2.23%；非均匀应用启用预取时，ENTROPYINDEX 的 IPC 加速为 2.08%，PRIME 与 XORHASH 分别为 0.35% 与 0.53%。对于无预取的 CVP 工作负载，ENTROPYINDEX 相比基准加速 3.04%，PRIME 与 XORHASH 分别为 1.52% 与 2.04%；启用预取时，ENTROPYINDEX 提升 IPC 1.60%，PRIME 与 XORHASH 分别为 0.63% 与 1.07%。

## 英文关键词

last level cache; indexing; hashing; entropy

## 中文关键词

末级缓存；索引；哈希；熵

[返回 Session 4A](index.md) · [MICRO 2024 主页](../index.md)
