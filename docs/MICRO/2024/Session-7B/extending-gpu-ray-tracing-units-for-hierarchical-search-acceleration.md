---
title: "Extending GPU Ray-Tracing Units for Hierarchical Search Acceleration"
description: "MICRO 2024 · Session 7B · 将 GPU 光线追踪单元扩展至层次化搜索加速"
tags:
  - "MICRO2024"
  - "GPU"
  - "Ray Tracing"
  - "BVH"
---

# Extending GPU Ray-Tracing Units for Hierarchical Search Acceleration

**中文标题：** 将 GPU 光线追踪单元扩展至层次化搜索加速

**所属 Session：** [Session 7B](index.md) · [MICRO 2024](../index.md)

**作者：** Aaron Barnes, Fangjia Shen, Timothy G. Rogers

**来源：** MICRO 2024，pp. 1027–1040；[DOI](https://doi.org/10.1109/MICRO61859.2024.00079)

## 英文摘要

Specialized ray-tracing acceleration units have become a common feature in GPU hardware, enabling real-time ray-tracing of complex scenes for the first time. The ray-tracing unit accelerates the traversal of a hierarchical tree data structure called a bounding volume hierarchy to determine whether rays have intersected triangle primitives. Hierarchical search algorithms are a fundamental software pattern common in many important domains, such as recommendation systems and point cloud registration, but are difficult for GPUs to accelerate because they are characterized by extensive branching and recursion. The ray-tracing unit overcomes these limitations with specialized hardware to traverse hierarchical data structures efficiently, but is mired by a highly specialized graphics API, which is not readily adaptable to general-purpose computation. We present the Hierarchical Search Unit (HSU), a flexible datapath to accelerate a more general class of hierarchical search algorithms, of which ray-tracing is one. We synthesize a baseline ray-intersection datapath and maximize functional unit reuse while extending the ray-tracing unit to support additional computations and a more general set of instructions. We demonstrate that the unit can improve the performance of three hierarchical search data structures in approximate nearest neighbors search algorithms and a B-tree key-value store index. For a minimal extension to the existing unit, our HSU improves the state-of-the-art GPU approximate nearest neighbor implementation by an average of 24.8% using the GPU's general computing interface.

## 中文摘要

专用光线追踪加速单元已成为 GPU 硬件的常见特性，首次使复杂场景的实时光线追踪成为可能。该光线追踪单元加速对一种称为层次包围盒（bounding volume hierarchy）的树形层次数据结构的遍历，以判定光线是否与三角形图元相交。层次化搜索算法是众多重要领域（如推荐系统与点云配准）中常见的基础软件模式，但由于其具有大量分支与递归的特征，GPU 难以对其加速。光线追踪单元通过专用硬件高效遍历层次数据结构克服了这些限制，却被高度专用的图形 API 所束缚，难以直接用于通用计算。我们提出层次化搜索单元（Hierarchical Search Unit，HSU）——一条灵活的数据通路，用于加速更为一般的层次化搜索算法类别（光线追踪只是其中之一）。我们综合出基线光线求交数据通路，并在扩展光线追踪单元以支持额外运算与更一般的指令集的同时，最大化功能单元复用。我们表明，该单元能够提升近似最近邻搜索算法中三种层次化搜索数据结构的性能，以及一个 B 树键值存储索引的性能。作为对既有单元的最小扩展，我们的 HSU 借助 GPU 的通用计算接口，将最先进的 GPU 近似最近邻实现的性能平均提升 24.8%。

## 英文关键词

GPU; Ray-Tracing; BVH; Nearest Neighbors

## 中文关键词

GPU；光线追踪；BVH；最近邻

[返回 Session 7B](index.md) · [MICRO 2024 主页](../index.md)
