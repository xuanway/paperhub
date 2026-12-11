---
title: "Memento: An Adaptive, Compiler-Assisted Register File Cache for GPUs"
description: "ISCA 2024 · Session 8B · Memento：一种面向 GPU 的自适应、编译器辅助寄存器堆缓存"
tags:
  - "ISCA2024"
  - "GPU"
  - "Register File Cache"
  - "Issue Scheduler"
---

# Memento: An Adaptive, Compiler-Assisted Register File Cache for GPUs

**中文标题：** Memento：一种面向 GPU 的自适应、编译器辅助寄存器堆缓存

**所属 Session：** [Session 8B](index.md) · [ISCA 2024](../index.md)

**作者：** Mojtaba Abaie Shoushtary, Jose Maria Arnau, Jordi Tubella Murgadas, Antonio Gonzalez

**来源：** ISCA 2024，pp. 978–990；[DOI](https://doi.org/10.1109/ISCA59077.2024.00075)

## 英文摘要

Modern GPUs require an enormous register file (RF) to store the context of thousands of active threads. It consumes considerable energy and contains multiple large banks to provide enough throughput. Thus, a RF caching mechanism can significantly improve the performance and energy consumption of the GPUs by avoiding reads from the large banks that consume significant energy and may cause port conflicts. This paper introduces an energy-efficient RF caching mechanism called Memento that repurposes an existing component in GPUs' RF to operate as a cache in addition to its original functionality. In this way, Memento minimizes the overhead of adding a RF cache to GPUs. Besides, Memento leverages an issue scheduling policy that utilizes the reuse distance of the values in the RF cache and is controlled by a dynamic algorithm. The goal is to adapt the issue policy to the run-time program characteristics to maximize the GPU's performance and the hit ratio of the RF cache. The reuse distance is approximated by the compiler using profiling and is used at run time by the proposed caching scheme. We show that Memento reduces the number of reads to the RF banks by 46.4% and the dynamic energy of the RF by 28.3%. Besides, it improves performance by 6.1% while adding only 2KB of extra storage per core to the baseline RF of 256KB, which represents a negligible overhead of 0.78%.

## 中文摘要

现代 GPU 需要庞大的寄存器堆（RF）来保存数千个活动线程的上下文。它消耗可观的能量，并包含多个大容量存储体（bank）以提供足够的吞吐量。因此，寄存器堆缓存机制通过避免读取那些消耗大量能量且可能引发端口冲突的大容量存储体，可显著改善 GPU 的性能与能耗。本文提出一种名为 Memento 的高能效寄存器堆缓存机制，它复用 GPU 寄存器堆中已有的组件，使其在原有功能之外还作为缓存工作。通过这种方式，Memento 将向 GPU 添加寄存器堆缓存的额外开销降至最低。此外，Memento 采用一种发射调度策略，该策略利用寄存器堆缓存中数值的复用距离（reuse distance），并由动态算法控制。其目标是使发射策略适应运行时的程序特征，以最大化 GPU 性能与寄存器堆缓存的命中率。复用距离由编译器借助性能剖析（profiling）进行近似估计，并在运行时被所提出的缓存方案使用。我们表明，Memento 将对寄存器堆存储体的读取次数减少了 46.4%，并将寄存器堆的动态能耗降低了 28.3%。此外，它在每个核仅向 256KB 的基线寄存器堆增加 2KB 额外存储的情况下，将性能提升了 6.1%，这代表着 0.78% 的可忽略开销。

## 英文关键词

GPU; Register File Cache; Issue Scheduler; Operand Collector Unit; Microarchtiecture; Compiler Assistance; Cache

## 中文关键词

GPU；寄存器堆缓存；发射调度器；操作数收集单元；微架构；编译器辅助；缓存

[返回 Session 8B](index.md) · [ISCA 2024 主页](../index.md)
