---
title: "Differential-Matching Prefetcher for Indirect Memory Access"
description: "HPCA 2024 · Side-Channel & Microarchitecture"
tags:
  - "HPCA2024"
  - "Side-Channel & Microarchitecture"
---

# Differential-Matching Prefetcher for Indirect Memory Access

**作者：** Gelin Fu, Tian Xia, Zhongpei Luo, Ruiyang Chen, Wenzhe Zhao, Pengju Ren（Xi'an Jiaotong University）

**会议：** HPCA 2024，pp. 439–453；[DOI](https://doi.org/10.1109/HPCA57654.2024.00040)

---

## 中文标题

面向间接访存的差分匹配预取器

## 英文摘要

Indirect memory access is a critical bottleneck for modern CPUs, especially for graph analysis and sparse linear algebra applications, where the values of one data array are used to generate the fetching addresses of another array. It often causes irregular data accesses with poor temporal and spatial locality that are difficult to be captured by conventional hardware prefetchers. For many complex workloads, such indirect access patterns may have different types and are nested in a multiple-level form. Moreover, branch mispredictions would further disturb their patterns, making them even harder to detect. As a result, existing hardware prefetchers are unable to fully prefetch complex indirect patterns.

This paper proposes DMP, a low-cost hardware prefetcher to improve the memory latency in several representative irregular workloads. DMP targets four types of indirect memory access patterns including single, range, multi-level, and multi-way indirect access. DMP uses differential matching to identify an indirect access pattern in pair with its corresponding index stream. Then DMP uses a flexible prefetching mechanism to dynamically adapt the prefetching degree to maintain prefetching coverage.

We evaluate the performance, energy consumption, and transistor cost of DMP among various algorithms from GAP, NAS, and HPCC benchmarks. DMP improves performance by 1.8× (up to 5.6×) on average against state-of-the-art hardware prefetchers and 1.2× (up to 2.3×) speedup against state-of-the-art compiler-based prefetcher Prodigy. Besides, the proposed design is optimized to take only 0.9KB of storage, making it feasible to be integrated into current CPU designs.

## 中文摘要

间接访存是现代 CPU 的关键瓶颈，在利用一个数据数组的取值生成另一个数组取数地址的图分析与稀疏线性代数应用中尤为突出。它往往造成时间与空间局部性都很差的不规则访存，常规硬件预取器难以捕获。对许多复杂工作负载而言，这类间接访问模式可能存在不同类型，并以多级形式嵌套。此外，分支误预测还会进一步扰动其模式，使其更难检测。因此，现有硬件预取器无法完整预取复杂的间接访问模式。

本文提出 DMP——一种低成本硬件预取器，用于改善若干代表性不规则工作负载的内存时延。DMP 针对四类间接访存模式：单一、区间、多级与多路间接访问。DMP 采用差分匹配，将间接访问模式与其对应的索引流成对识别；随后 DMP 采用灵活的预取机制，动态调整预取幅度以维持预取覆盖率。

我们从 GAP、NAS 与 HPCC 基准中的多种算法评估了 DMP 的性能、能耗与晶体管开销。DMP 相比最先进的硬件预取器平均提升性能 1.8×（最高 5.6×），相比最先进的基于编译器的预取器 Prodigy 加速 1.2×（最高 2.3×）。此外，所提设计经优化后仅占用 0.9KB 存储，使其可集成到现有 CPU 设计中。

## 英文关键词

hardware prefetching; indirect memory access; differential matching; irregular access pattern; memory latency

## 中文关键词

硬件预取；间接访存；差分匹配；不规则访问模式；内存时延

[返回 Session 3B](index.md) · [HPCA 2024 主页](../index.md)
