---
title: "BitNN: A Bit-Serial Accelerator for K-Nearest Neighbor Search in Point Clouds"
description: "ISCA 2024 · Session 10B · BitNN：面向点云 k 近邻搜索的位串行加速器"
tags:
  - "ISCA2024"
  - "k-nearest neighbor search"
  - "bit-serial"
  - "accelerators"
---

# BitNN: A Bit-Serial Accelerator for K-Nearest Neighbor Search in Point Clouds

**中文标题：** BitNN：面向点云 k 近邻搜索的位串行加速器

**所属 Session：** [Session 10B](index.md) · [ISCA 2024](../index.md)

**作者：** Meng Han, Liang Wang, Limin Xiao, Hao Zhang, Tianhao Cai, Jiale Xu, Yibo Wu, Chenhao Zhang, Xiangrong Xu

**来源：** ISCA 2024，pp. 1278–1292；[DOI](https://doi.org/10.1109/ISCA59077.2024.00095)

## 英文摘要

Point cloud-based machine perception applications have achieved great success in various scenarios. In this work, we focus on point cloud k-Nearest Neighbor (kNN) search, an important kernel for point clouds. Existing kNN acceleration techniques have overlooked the operation-level optimization in the Euclidean distance computation operations, which suffer from low efficiency due to a number of unnecessary computations and various data precision requirements. We reconsider point cloud kNN search from a new bit-serial computation perspective and propose BitNN, a bit-serial architecture for point cloud kNN search. BitNN supports adaptive precision processing and unnecessary computing reduction, significantly improving the performance and power efficiency of kNN search. To achieve that, we first propose a bit-serial computation method for kNN search, which derives a recursive expression to compute the Euclidean distance bit by bit. Then, the dimension-wise point cloud encoding method and point-wise data layout method are proposed to enable adaptive precision processing based on bit-serial computation. Furthermore, we present an early termination mechanism for bit-serial kNN search. By estimating the lower bound of distance based on a few bits, a number of unnecessary computations can be reduced. Finally, we design an efficient bit-serial accelerator for kNN search. The accelerator exploits the massive parallelism to improve computing efficiency. We evaluate BitNN with several widely used point cloud datasets. BitNN achieves up to 6.6× speed-up and 3.6× power efficiency compared to a comparable sized architecture. Moreover, BitNN can be easily integrated into existing bit-parallel kNN accelerators. We enhance the state-of-the-art kNN accelerator, ParallelNN, with bit-serial computation techniques, achieving up to 4.4× speed-up and 2.9× power efficiency.

## 中文摘要

基于点云的机器感知应用已在多种场景中取得巨大成功。本文聚焦点云 k 近邻（kNN）搜索这一点云的重要内核。现有的 kNN 加速技术忽视了欧氏距离计算中的操作级优化，由于大量不必要的计算与多样的数据精度需求，这些计算效率低下。我们从全新的位串行计算视角重新审视点云 kNN 搜索，并提出 BitNN——一种用于点云 kNN 搜索的位串行架构。BitNN 支持自适应精度处理与不必要计算的削减，显著提升 kNN 搜索的性能与能效。为此，我们首先提出一种用于 kNN 搜索的位串行计算方法，推导出逐位计算欧氏距离的递归表达式。然后，提出按维度划分的点云编码方法与按点的数据布局方法，以支持基于位串行计算的自适应精度处理。此外，我们为位串行 kNN 搜索提出一种提前终止机制：通过基于少量位估计距离下界，可减少大量不必要的计算。最后，我们设计了一款高效的 kNN 搜索位串行加速器，利用大规模并行来提升计算效率。我们使用若干广泛使用的点云数据集对 BitNN 进行评估。相比同等规模的架构，BitNN 最高取得 6.6× 的加速与 3.6× 的能效提升。此外，BitNN 可方便地集成到现有的位并行 kNN 加速器中：我们用位串行计算技术改造了最先进的 kNN 加速器 ParallelNN，最高取得 4.4× 的加速与 2.9× 的能效提升。

## 英文关键词

k-nearest neighbor search; bit-serial; accelerators; point clouds

## 中文关键词

k 近邻搜索；位串行；加速器；点云

[返回 Session 10B](index.md) · [ISCA 2024 主页](../index.md)
