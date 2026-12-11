---
title: "PointCIM: A Computing-in-Memory Architecture for Accelerating Deep Point Cloud Analytics"
description: "MICRO 2024 · Session 9B · PointCIM：加速深度点云分析的存内计算架构"
tags:
  - "MICRO2024"
  - "Computing-in-Memory"
  - "Point Cloud"
  - "Deep Neural Network"
---

# PointCIM: A Computing-in-Memory Architecture for Accelerating Deep Point Cloud Analytics

**中文标题：** PointCIM：加速深度点云分析的存内计算架构

**所属 Session：** [Session 9B](index.md) · [MICRO 2024](../index.md)

**作者：** Xuan-Jun Chen, Han-Ping Chen, Chia-Lin Yang

**来源：** MICRO 2024，pp. 1309–1322；[DOI](https://doi.org/10.1109/MICRO61859.2024.00097)

## 英文摘要

Efficient deep point cloud (PC) analytics is crucial for numerous emerging applications such as autonomous vehicles and augmented and virtual reality. Our roofline model analysis reveals that the "memory wall" bottleneck primarily constrains the execution efficiency of deep PC analytics, providing valuable insight into optimization opportunities. In contrast to previous works, which greatly rely on approximating the original algorithm to fit hardware limitations, the approach presented in this paper is analytical; that is, our approach does not require any modification to the original algorithm, thus preserving its integrity and accuracy. In this paper, we introduce PointCIM, the first deep PC analytics accelerator that leverages computing-in-memory (CIM) optimization opportunities to address memory inefficiency. We identify that existing in-memory methods cannot fully support the distance function required by PC network inference. To address the challenge, we propose computation optimizations, including the Base+Offset mapping and early stopping for bit-serial computation, not only to enable full support for PC network inference in memory, but also to significantly improve hardware efficiency. We design the CIM architecture support for the proposed computation optimizations, including the memristor crossbar architecture, custom peripheral logic, data layout, and pipelined execution. Evaluation results show that the designed accelerator provides an average speedup of 17.1× and an energy reduction of 9.6× compared to the baseline of a typical edge SoC. We also compare PointCIM with several state-of-the-art PC accelerators, yielding up to 10.7× speedup and 4.9× energy savings.

## 中文摘要

高效的深度点云（point cloud，PC）分析对自动驾驶、增强现实与虚拟现实等众多新兴应用至关重要。我们的 roofline 模型分析表明，深度点云分析的执行效率主要受“内存墙”瓶颈制约，这为优化机会提供了有价值的洞见。与大量依赖近似原始算法以迁就硬件限制的既有工作不同，本文提出的方法是解析式的：即我们的方法无需对原始算法做任何修改，从而保持其完整性与准确性。本文提出 PointCIM——首个利用存内计算（CIM）优化机会来解决内存低效问题的深度点云分析加速器。我们指出，既有存内方法无法完全支持点云网络推理所需的距离函数。为应对该挑战，我们提出若干计算优化，包括 Base+Offset 映射与位串行计算的提前终止，不仅使点云网络推理能够在内存中获完整支持，也显著提升硬件效率。我们为所提计算优化设计了相应的 CIM 架构支撑，包括忆阻交叉阵列架构、定制外围逻辑、数据布局与流水化执行。评估结果表明，所设计加速器相比典型边缘 SoC 基线平均取得 17.1× 加速与 9.6× 的能耗降低。我们还将 PointCIM 与若干最先进的点云加速器进行比较，取得最高 10.7× 加速与 4.9× 节能。

## 英文关键词

computing-in-memory accelerator; point cloud; deep neural network

## 中文关键词

存内计算加速器；点云；深度神经网络

[返回 Session 9B](index.md) · [MICRO 2024 主页](../index.md)
