---
title: "UFC: A Unified Accelerator for Fully Homomorphic Encryption"
description: "MICRO 2024 · Session 3B · UFC：面向全同态加密的统一加速器"
tags:
  - "MICRO2024"
  - "Fully Homomorphic Encryption"
  - "Cryptography"
  - "Hardware Acceleration"
---

# UFC: A Unified Accelerator for Fully Homomorphic Encryption

**中文标题：** UFC：面向全同态加密的统一加速器

**所属 Session：** [Session 3B](index.md) · [MICRO 2024](../index.md)

**作者：** Minxuan Zhou, Yujin Nam, Xuan Wang, Youhak Lee, Chris Wilkerson, Raghavan Kumar, Sachin Taneja, Sanu Mathew, Rosario Cammarota, Tajana Rosing

**来源：** MICRO 2024，pp. 352–365；[DOI](https://doi.org/10.1109/MICRO61859.2024.00034)

## 英文摘要

Fully homomorphic encryption (FHE) is crucial for post-quantum privacy-preserving computing. Researchers have proposed various FHE schemes that excel at different encrypted computations, such as single-instruction multiple-data (SIMD) arithmetic or arbitrary single-data functions. Hybrid-scheme FHE, which exploits appropriate schemes for specific tasks, is essential for real-world applications requiring optimal performance and accuracy. However, existing FHE accelerators only adopt scheme-specific custom designs, leading to inefficiency or lack of capability to support applications in hybrid FHE settings. In this work, we propose a Unified FHE aCcelerator (UFC) that provides better performance and cost-efficiency than prior scheme-specific accelerators on hybrid FHE applications. Our design process involves a comprehensive analysis of processing flows to abstract the primitives covering all operations in hybrid FHE applications. The UFC architecture primarily comprises hardware function units for these primitives, diverging from the deeply pipelined units in previous designs. This approach enables high hardware utilization across different FHE schemes. Furthermore, we propose several algorithm-hardware co-optimizations to minimize the hardware cost of supporting various data shuffling patterns in FHE. This enables high-throughput implementation of function units that provide good cost efficiency. We also propose several compiler-level optimizations to achieve high hardware utilization of the unified architecture for computing FHE data in various algorithmic parameter settings. We evaluate the performance of UFC on different FHE programs, including scheme-specific and hybrid-scheme workloads. Our experiments show that UFC provides up to 6.0× speedup and 1.6× delay-energy-area efficiency improvement over state-of-the-art FHE accelerators.

## 中文摘要

全同态加密（FHE）对后量子隐私保护计算至关重要。研究者已提出多种 FHE 方案，它们各擅长不同的加密计算，例如单指令多数据（SIMD）算术或任意单数据函数。混合方案 FHE——为特定任务选用合适的方案——对于需要最优性能与精度的真实应用必不可少。然而，现有 FHE 加速器仅采用针对单一方案的定制设计，导致效率不足或无法支持混合 FHE 场景下的应用。本文提出统一 FHE 加速器（Unified FHE aCcelerator，UFC），在混合 FHE 应用上相比此前针对单一方案的加速器提供更好的性能与成本效率。我们的设计流程包括对处理流程的全面分析，以抽象出覆盖混合 FHE 应用中所有运算的原语。UFC 架构主要由面向这些原语的硬件功能单元构成，有别于此前设计中的深度流水线单元，因而能在不同 FHE 方案之间实现高硬件利用率。此外，我们提出若干算法—硬件协同优化，以最小化支持 FHE 中各类数据重排模式所需的硬件成本，从而使功能单元能够高吞吐实现并具备良好成本效率。我们还提出若干编译器层面的优化，使统一架构在各种算法参数设置下计算 FHE 数据时均获得高硬件利用率。我们在不同 FHE 程序（包括单方案与混合方案工作负载）上评估了 UFC 的性能。实验表明，UFC 相比最先进的 FHE 加速器最高取得 6.0× 加速与 1.6× 的时延—能耗—面积效率提升。

## 英文关键词

fully homomorphic encryption; cryptography; hardware acceleration; domain-specific architectures

## 中文关键词

全同态加密；密码学；硬件加速；领域专用架构

[返回 Session 3B](index.md) · [MICRO 2024 主页](../index.md)
