---
title: "GVARP: Detecting Performance Variance on Large-Scale Heterogeneous System"
description: "SC 2024 · Performance Analysis · GVARP：检测大规模异构系统上的性能波动"
tags:
  - "SC2024"
  - "Fault-Tolerance, Reliability, Maintainability, and Adaptability"
  - "Middleware and System Software"
  - "Performance Evaluation and/or Optimization Tools"
---

# GVARP: Detecting Performance Variance on Large-Scale Heterogeneous System

**中文标题：** GVARP：检测大规模异构系统上的性能波动

**所属 Session：** [Performance Analysis](index.md) · [SC 2024](../index.md)

**作者：** Xin You, Zhibo Xuan, Hailong Yang, Zhongzhi Luan, Yi Liu, Depei Qian

**来源：** SC 2024，pp. 900–915；[DOI](https://doi.org/10.1109/SC41406.2024.00063)

## 英文摘要

Performance variance is one of the nasty pitfalls of large-scale heterogeneous systems, which can lead to unexpected and unpredictable performance degradation for parallel programs. Such performance issues typically arise from various random hardware and software faults, making it exceedingly difficult to pinpoint the exact causes of performance variance in specific instances. In this paper, we propose GVARP, a performance variance detection tool for large-scale heterogeneous systems. GVARP employs static analysis to identify the performance-critical parameters of kernel functions. Additionally, GVARP segments the program execution with external library calls and asynchronous kernel operations. Then GVARP constructs a state transfer graph and estimates the workload of each program segment to identify and cluster instances of similar workloads, facilitating the detection of performance variance. Our evaluation results demonstrate that GVARP effectively detects performance variance at a large scale with acceptable overhead and provides intuitive insights to locate the sources of performance variance.

## 中文摘要

性能波动是大规模异构系统最棘手的陷阱之一，它会导致并行程序出现意外且不可预测的性能下降。此类性能问题通常源自各种随机的硬件和软件故障，使得在具体实例中精确定位性能波动的确切原因极为困难。本文提出 GVARP，一种面向大规模异构系统的性能波动检测工具。GVARP 采用静态分析来识别 kernel 函数的性能关键参数。此外，GVARP 以外部库调用和异步 kernel 操作对程序执行进行分段。随后，GVARP 构建状态转移图并估计每个程序段的工作量，以识别并聚类具有相似工作量的实例，从而便于检测性能波动。我们的评估结果表明，GVARP 能够以可接受的开销在大规模下有效检测性能波动，并提供直观的洞察来定位性能波动的来源。

## 英文关键词

Large-Scale Heterogeneous System, Performance Variance, Performance Analysis

## 中文关键词

大规模异构系统；性能波动；性能分析

[返回 Performance Analysis](index.md) · [SC 2024 主页](../index.md)
