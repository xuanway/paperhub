---
title: "Atomic Cache: Enabling Efficient Fine-Grained Synchronization with Relaxed Memory Consistency on GPGPUs through In-Cache Atomic Operations"
description: "MICRO 2024 · Session 5A · Atomic Cache：通过缓存内原子操作在 GPGPU 上实现松弛内存一致性下的高效细粒度同步"
tags:
  - "MICRO2024"
  - "GPGPU"
  - "Processing-in-Memory"
  - "Cache"
---

# Atomic Cache: Enabling Efficient Fine-Grained Synchronization with Relaxed Memory Consistency on GPGPUs through In-Cache Atomic Operations

**中文标题：** Atomic Cache：通过缓存内原子操作在 GPGPU 上实现松弛内存一致性下的高效细粒度同步

**所属 Session：** [Session 5A](index.md) · [MICRO 2024](../index.md)

**作者：** Yicong Zhang, Mingyu Wang, Wangguang Wang, Yangzhan Mai, Haiqiu Huang, Zhiyi Yu

**来源：** MICRO 2024，pp. 671–685；[DOI](https://doi.org/10.1109/MICRO61859.2024.00056)

## 英文摘要

General-purpose graphics processing unit (GPGPU), widely recognized as an exceptional computing platform for deploying emerging parallel applications, requires strict adherence to atomicity and memory consistency models for shared variable synchronization. This is crucial to ensure deterministic execution and leverage the performance advantages of the GPGPU single-instruction-multiple-threads architecture. However, the escalating demand for shared variable updates across thread blocks, notably in applications like deep neural networks and graph analysis, significantly exacerbates the serialization overhead of atomic operations due to the von Neumann bottleneck. Additionally, the overhead introduced by memory fences supporting the memory consistency model further complicates this fine-grained synchronization requirement. To address these challenges, this paper proposes Atomic Cache, facilitating an In-Cache computing hardware-software co-design for GPGPUs. At the software level, we propose relaxed memory consistency based on non-ordering commutativity to alleviate the execution of in-cache atomic operations. At the hardware level, we propose a dual-ported SRAM with a locality-aware hash mapping strategy to facilitate in-cache atomic operations and eliminate memory fence overhead. We conduct experiments on a cycle-accurate simulator, and the results demonstrate that Atomic Cache achieves an average speedup of 1.70× compared to the baseline GPGPU.

## 中文摘要

通用图形处理器（GPGPU）被公认为部署新兴并行应用的卓越计算平台，其对共享变量同步要求严格遵循原子性与内存一致性模型——这对于保证确定性执行、发挥 GPGPU 单指令多线程架构的性能优势至关重要。然而，跨线程块的共享变量更新需求不断攀升（尤其在深度神经网络与图分析等应用中），因冯·诺依曼瓶颈而显著加剧了原子操作的串行化开销。此外，支撑内存一致性模型的内存栅栏所引入的开销，进一步使这一细粒度同步需求更为棘手。为应对这些挑战，本文提出 Atomic Cache，为 GPGPU 提供一种缓存内计算的软硬件协同设计。在软件层面，我们提出基于无序可交换性（non-ordering commutativity）的松弛内存一致性，以减轻缓存内原子操作的执行负担；在硬件层面，我们提出一种采用局部性感知哈希映射策略的双端口 SRAM，以支撑缓存内原子操作并消除内存栅栏开销。我们在周期精确模拟器上开展实验，结果表明 Atomic Cache 相比基线 GPGPU 平均取得 1.70× 加速。

## 英文关键词

General-purpose graphics processing unit (GPGPU); cache; processing-in-memory (PIM); static random-access memory (SRAM)

## 中文关键词

通用图形处理器（GPGPU）；缓存；存内处理（PIM）；静态随机存取存储器（SRAM）

[返回 Session 5A](index.md) · [MICRO 2024 主页](../index.md)
