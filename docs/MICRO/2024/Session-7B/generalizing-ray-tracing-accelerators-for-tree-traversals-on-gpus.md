---
title: "Generalizing Ray Tracing Accelerators for Tree Traversals on GPUs"
description: "MICRO 2024 · Session 7B · 将光线追踪加速器推广至 GPU 上的树遍历"
tags:
  - "MICRO2024"
  - "GPU"
  - "Accelerator"
  - "Tree Traversal"
---

# Generalizing Ray Tracing Accelerators for Tree Traversals on GPUs

**中文标题：** 将光线追踪加速器推广至 GPU 上的树遍历

**所属 Session：** [Session 7B](index.md) · [MICRO 2024](../index.md)

**作者：** Dongho Ha, Lufei Liu, Yuan Hsi Chou, Seokjin Go, Won Woo Ro, Hung-Wei Tseng, Tor M. Aamodt

**来源：** MICRO 2024，pp. 1041–1057；[DOI](https://doi.org/10.1109/MICRO61859.2024.00080)

## 英文摘要

Tree traversal is a fundamental operation in many applications, such as database indexing and physics simulations. Although tree traversals feature high parallelism, they are inherently divergent and irregular, leading to inefficient performance on GPUs. Tree traversals are also prevalent in ray tracing, which is executed on dedicated Ray-Tracing Accelerators (RTAs) in modern GPUs to mitigate inefficiencies such as control flow divergence and underutilization of memory bandwidth by irregular memory accesses. In this paper, we propose the Tree Traversal Accelerator (TTA) to replicate the success of RTAs in ray tracing for general tree traversal applications. TTAs extend RTAs to support tree structures and operations beyond those in ray tracing, such as B-Tree search and radius search algorithms, by modifying existing computing units. Despite TTAs' effectiveness, they still rely on fixed-function computations, making it challenging to support other tree-based applications such as N-Body simulation fully. Thus, we introduce TTA+ as an alternative design, which modularizes the RTA computing units and makes them programmable, trading some efficiency for flexibility. With less than 1% increase in RTA area, our proposals can achieve up to 5.4× speedup for B-Tree search, 1.7× for N-Body simulation, and 1.2× for select ray-tracing applications.

## 中文摘要

树遍历是数据库索引与物理模拟等众多应用中的基本操作。尽管树遍历具有高度并行性，但其本身存在分歧与不规则性，导致在 GPU 上性能低效。树遍历在光线追踪中同样普遍，而现代 GPU 在专用光线追踪加速器（Ray-Tracing Accelerator，RTA）上执行光线追踪，以缓解控制流分歧以及不规则访存造成的带宽利用率不足等低效问题。本文提出树遍历加速器（Tree Traversal Accelerator，TTA），把 RTA 在光线追踪中的成功复制到通用树遍历应用中。TTA 通过修改既有计算单元，将 RTA 扩展至支持光线追踪之外的树结构与操作，例如 B 树搜索与半径搜索算法。尽管 TTA 有效，它仍依赖固定功能计算，因而难以完全支持 N 体模拟等其他基于树的应用。因此，我们提出另一种设计 TTA+，它将 RTA 计算单元模块化并使其可编程，以一定效率换取灵活性。在 RTA 面积增加不足 1% 的前提下，我们的方案可为 B 树搜索取得最高 5.4× 加速、为 N 体模拟取得 1.7× 加速、为部分光线追踪应用取得 1.2× 加速。

## 英文关键词

GPU; Accelerator; Tree Traversal

## 中文关键词

GPU；加速器；树遍历

## 代码与研究制品

- 研究制品归档：[https://doi.org/10.5281/zenodo.13294690](https://doi.org/10.5281/zenodo.13294690)

以上入口来自论文正文或 Artifact 附录。

[返回 Session 7B](index.md) · [MICRO 2024 主页](../index.md)
