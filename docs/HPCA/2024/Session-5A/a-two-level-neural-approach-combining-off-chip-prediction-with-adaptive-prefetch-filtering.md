---
title: "A Two Level Neural Approach Combining Off-Chip Prediction with Adaptive Prefetch Filtering"
description: "HPCA 2024 · Microarchitecture"
tags:
  - "HPCA2024"
  - "Microarchitecture"
---

# A Two Level Neural Approach Combining Off-Chip Prediction with Adaptive Prefetch Filtering

**作者：** Alexandre Valentin Jamet, Lluc Alvarez, Marc Casas（Barcelona Supercomputing Center / Universitat Politècnica de Catalunya）；Georgios Vavouliotis（Huawei Zurich Research Center）；Daniel A. Jiménez（Texas A&M University）

**会议：** HPCA 2024，pp. 528–542；[DOI](https://doi.org/10.1109/HPCA57654.2024.00046)

---

## 中文标题

结合芯片外预测与自适应预取过滤的两级神经网络方法

## 英文摘要

To alleviate the performance and energy overheads of contemporary applications with large data footprints, we propose the Two Level Perceptron (TLP) predictor, a neural mechanism that effectively combines predicting whether an access will be off-chip with adaptive prefetch filtering at the first-level data cache (L1D). TLP is composed of two connected microarchitectural perceptron predictors, named First Level Predictor (FLP) and Second Level Predictor (SLP). FLP performs accurate off-chip prediction by using several program features based on virtual addresses and a novel selective delay component. The novelty of SLP relies on leveraging off-chip prediction to drive L1D prefetch filtering by using physical addresses and the FLP prediction as features. TLP constitutes the first hardware proposal targeting both off-chip prediction and prefetch filtering using a multi-level perceptron hardware approach. TLP only requires 7KB of storage.

To demonstrate the benefits of TLP we compare its performance with state-of-the-art approaches using off-chip prediction and prefetch filtering on a wide range of single-core and multi-core workloads. Our experiments show that TLP reduces the average DRAM transactions by 30.7% and 17.7%, as compared to a baseline using state-of-the-art cache prefetchers but no off-chip prediction mechanism, across the single-core and multi-core workloads, respectively, while recent work significantly increases DRAM transactions. As a result, TLP achieves geometric mean performance speedups of 6.2% and 11.8% across single-core and multi-core workloads, respectively. In addition, our evaluation demonstrates that TLP is effective independently of the L1D prefetching logic.

## 中文摘要

为缓解具有大内存足迹的当代应用在性能与能耗上的开销，我们提出两级感知机（Two Level Perceptron，TLP）预测器——一种神经机制，它将"某次访问是否会落到芯片外"的预测与一级数据缓存（L1D）上的自适应预取过滤有效结合。TLP 由两个相互连接的微架构感知机预测器组成，分别称为第一级预测器（FLP）与第二级预测器（SLP）。FLP 利用基于虚拟地址的若干程序特征以及一种新颖的选择性延迟组件，实现精确的芯片外预测。SLP 的新颖之处在于：它以物理地址和 FLP 的预测作为特征，借助芯片外预测来驱动 L1D 预取过滤。TLP 是首个以多级感知机硬件途径同时针对芯片外预测与预取过滤的硬件方案，仅需 7KB 存储。

为展示 TLP 的收益，我们在广泛的单核与多核工作负载上，将其性能与采用芯片外预测与预取过滤的先进方案进行比较。实验表明，在单核与多核工作负载上，TLP 相比使用最先进缓存预取器但不含芯片外预测机制的基线，分别将平均 DRAM 事务数减少 30.7% 与 17.7%，而近期工作反而显著增加了 DRAM 事务。因此，TLP 在单核与多核工作负载上分别取得几何平均 6.2% 与 11.8% 的性能加速。此外，我们的评估表明 TLP 的有效性不依赖于 L1D 预取逻辑。

## 英文关键词

Hardware Prefetching; Off-Chip Prediction; Prefetch Filtering; micro-architecture; Graph-Processing

## 中文关键词

硬件预取；芯片外预测；预取过滤；微架构；图处理

[返回 Session 5A](index.md) · [HPCA 2024 主页](../index.md)
