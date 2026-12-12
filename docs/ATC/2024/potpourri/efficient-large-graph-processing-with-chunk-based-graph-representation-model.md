---
title: "Efficient Large Graph Processing with Chunk-Based Graph Representation Model"
description: "ATC 2024 · Potpourri · 基于块图表示模型的高效大图处理"
tags:
  - "ATC2024"
  - "large graph processing"
  - "NVMe SSD"
  - "graph representation model"
---

# Efficient Large Graph Processing with Chunk-Based Graph Representation Model

**中文标题：** 基于块图表示模型的高效大图处理

**所属 Session：** [Potpourri](index.md) · [ATC 2024](../index.md)

**作者：** Rui Wang, Weixu Zong, Shuibing He, Xinyu Chen, Zhenxin Li, Zheng Dang

**来源：** ATC 2024，pp. 1239–1256；[官方页面](https://www.usenix.org/conference/atc24/presentation/wang-rui)

## 英文摘要

Existing external graph processing systems face challenges in terms of low I/O efficiency, expensive computation overhead, and high graph algorithm development costs when running on emerging NVMe SSDs, due to their reliance on complex loading and computing models that aim to convert numerous random I/Os into a few sequential I/Os. While in-memory graph systems working with memory-storage cache systems like OS page cache or TriCache, offer a promising solution for large graph processing with fine-grained I/Os and easy algorithm programming, they often overlook the specific characteristics of graph applications, resulting in inefficient graph processing. To address these challenges, we introduce ChunkGraph, an I/O-efficient graph system designed for processing large-scale graphs on NVMe SSDs. ChunkGraph introduces a novel chunk-based graph representation model, featuring classified and hierarchical vertex storage, and efficient chunk layout optimization. Evaluations show that ChunkGraph can outperform existing external graph systems, as well as inmemory graph systems relying on general cache systems, running several times faster.

## 中文摘要

现有外存图处理系统在新兴 NVMe SSD 上运行时，面临 I/O 效率低、计算开销昂贵以及图算法开发成本高等挑战，原因在于它们依赖复杂的加载与计算模型，试图将大量随机 I/O 转化为少量顺序 I/O。而与 OS 页缓存或 TriCache 等内存-存储缓存系统配合工作的内存图系统，为具有细粒度 I/O 且易于算法编程的大规模图处理提供了有前景的解决方案，但它们往往忽略图应用的具体特征，导致图处理效率低下。为应对这些挑战，我们提出 ChunkGraph，一个面向 NVMe SSD 上大规模图处理的 I/O 高效图系统。ChunkGraph 引入了一种新颖的基于块的图表示模型，具备分类且分层的顶点存储，以及高效的块布局优化。评估表明，ChunkGraph 能够胜过现有外存图系统以及依赖通用缓存系统的内存图系统，运行速度快数倍。

## 英文关键词

large graph processing ; NVMe SSD ; graph representation model ; external graph systems ; chunk layout optimization

## 中文关键词

大图处理；NVMe SSD；图表示模型；外存图系统；块布局优化

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
