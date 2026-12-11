---
title: "Scalar Vector Runahead"
description: "MICRO 2024 · Session 10A · Scalar Vector Runahead：面向有序核的标量向量前瞻执行"
tags:
  - "MICRO2024"
  - "Microarchitecture (CPU)"
  - "Data Prefetching"
  - "Runahead"
---

# Scalar Vector Runahead

**中文标题：** Scalar Vector Runahead：面向有序核的标量向量前瞻执行

**所属 Session：** [Session 10A](index.md) · [MICRO 2024](../index.md)

**作者：** Jaime Roelandts, Ajeya Naithani, Sam Ainsworth, Timothy M. Jones, Lieven Eeckhout

**来源：** MICRO 2024，pp. 1367–1381；[DOI](https://doi.org/10.1109/MICRO61859.2024.00101)

## 英文摘要

Modern graph and database processing typically takes place on high-end servers in data centers. However, with growing concerns of data privacy, trustworthiness, and all-time connectivity, there has been a shift toward increased analytics processing on edge devices such as mobile phones. In an ideal scenario, we would run these applications on the energy-efficient in-order cores available in these systems rather than the power-hungry out-of-order cores. However, these applications typically feature an extremely low computation-to-communication ratio and irregular memory accesses, meaning their performance is memory-bound, and out-of-order cores provide significant performance advantages over their in-order counterparts. Although prior work on Vector Runahead has substantially improved the performance of graph applications on very large out-of-order cores, it incurs high complexity and power consumption, so is unsuitable for energy-efficient in-order processors. Scalar Vector Runahead (SVR) extracts high memory-level parallelism on simple in-order cores by piggybacking on existing instructions executed on the processor leading to future irregular memory accesses. SVR executes multiple transient, independent, parallel instances of memory accesses and their chains initiated from different values of a predicted induction variable to move mutually independent memory accesses next to each other to hide dependent stalls. With a hardware overhead of only 2 KiB, SVR delivers 3.2× higher performance than a baseline 3-wide in-order core, and 1.3× higher performance than a full out-of-order core, while halving energy consumption. Increasing the overhead to 9 KiB to account for a larger register file, SVR can extend the speedup relative to an out-of-order core to 1.7×.

## 中文摘要

现代图处理与数据库处理通常发生在数据中心的服务器上。然而，随着对数据隐私、可信性与全时连接的顾虑上升，分析处理正转向手机等边缘设备。理想情形下，我们希望把这些应用运行在系统中可用的高能效有序核上，而非高功耗的乱序核。然而这类应用通常具有极低的计算通信比与不规则的访存，意味着其性能受限于内存，而乱序核相较有序核具有显著性能优势。尽管此前关于向量前瞻（Vector Runahead）的工作已在超大型乱序核上大幅提升图应用性能，但其复杂度与功耗都很高，不适合高能效的有序处理器。标量向量前瞻（Scalar Vector Runahead，SVR）通过搭载于处理器上已有的指令来提取高内存级并行：这些指令会引向未来的不规则访存。SVR 执行多个瞬态的、相互独立的并行访存实例及其链，这些实例由预测归纳变量的不同取值发起，从而把彼此独立的访存挨在一起，以隐藏依赖停顿。SVR 的硬件开销仅 2 KiB，却比基线 3 发射有序核性能高 3.2×，比完整乱序核性能高 1.3×，同时能耗减半。当开销增至 9 KiB 以支撑更大的寄存器文件时，SVR 相对乱序核的加速可提升至 1.7×。

## 英文关键词

microarchitecture (CPU); data prefetching; runahead; graph processing

## 中文关键词

微架构（CPU）；数据预取；前瞻执行；图处理

[返回 Session 10A](index.md) · [MICRO 2024 主页](../index.md)
