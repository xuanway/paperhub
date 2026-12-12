---
title: "SPARK: An Efficient Hybrid Acceleration Architecture with Run-time Sparsity-Aware Scheduling for TinyML Learning"
description: "DAC 2024 · From Conception to Deployment, a Journey in CPS and IoT Design · SPARK：面向 TinyML 学习的运行时稀疏感知调度高效混合加速架构"
tags:
  - "DAC2024"
  - "On-device learning"
  - "Sparsity-aware scheduling"
  - "In-pipeline acceleration"
---

# SPARK: An Efficient Hybrid Acceleration Architecture with Run-time Sparsity-Aware Scheduling for TinyML Learning

**中文标题：** SPARK：面向 TinyML 学习的运行时稀疏感知调度高效混合加速架构

**所属 Session：** [From Conception to Deployment, a Journey in CPS and IoT Design](index.md) · [DAC 2024](../index.md)

**作者：** Mingxuan Li, Qinzhe Zhi, Yanchi Dong, Le Ye, Tianyu Jia

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a137；[DOI](https://doi.org/10.1145/3649329.3657369)

## 英文摘要

Currently most TinyML devices only focus on inference, as training requires much more hardware resources. In this paper, we introduce SPARK, an efficient hybrid acceleration architecture with run-time sparsity-aware scheduling for TinyML learning. Besides a standalone accelerator, an in-pipeline acceleration unit is integrated within the CPU pipeline to support simultaneous forward and backward propagation. To better utilize sparsity and improve hardware utilization, a sparsity-aware acceleration scheduler is implemented to schedule the workload between two acceleration units. A unified memory system is also constructed to support transposable data fetch, reducing memory access. We implement SPARK using TSMC 22nm technology and evaluate different TinyML tasks. Compared with the baseline accelerator, SPARK achieves 4.1× performance improvement in average with only 2.27% area overhead. SPARK also outperforms off-shelf edge devices in performance by 9.4× with 446.0× higher efficiency.

## 中文摘要

目前大多数 TinyML 设备仅关注推理，因为训练需要多得多的硬件资源。本文介绍 SPARK，一种面向 TinyML 学习的高效混合加速架构，具备运行时稀疏感知调度能力。除独立的加速器之外，还在 CPU 流水线内部集成了一个流水线内加速单元，以支持前向与反向传播的同时进行。为了更好地利用稀疏性并提升硬件利用率，我们实现了一个稀疏感知加速调度器，在两个加速单元之间调度工作负载。我们还构建了统一的存储系统以支持可转置的数据读取，从而减少内存访问。我们采用 TSMC 22nm 工艺实现了 SPARK，并对不同的 TinyML 任务进行了评测。与基线加速器相比，SPARK 平均取得 4.1× 的性能提升，而面积开销仅为 2.27%。在性能上，SPARK 还以 446.0× 更高的能效超越了现成的边缘设备 9.4×。

## 英文关键词

On-device learning ; Sparsity-aware scheduling ; In-pipeline acceleration ; TinyML ; Unified memory system

## 中文关键词

端侧学习；稀疏感知调度；流水线内加速；TinyML；统一存储系统

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
