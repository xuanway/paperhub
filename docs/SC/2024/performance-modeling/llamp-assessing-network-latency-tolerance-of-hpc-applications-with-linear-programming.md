---
title: "LLAMP: Assessing Network Latency Tolerance of HPC Applications with Linear Programming"
description: "SC 2024 · Performance Modeling · LLAMP：利用线性规划评估 HPC 应用的网络延迟容忍度"
tags:
  - "SC2024"
  - "Heterogeneous Computing"
  - "Linear Algebra"
  - "Network"
---

# LLAMP: Assessing Network Latency Tolerance of HPC Applications with Linear Programming

**中文标题：** LLAMP：利用线性规划评估 HPC 应用的网络延迟容忍度

**所属 Session：** [Performance Modeling](index.md) · [SC 2024](../index.md)

**作者：** Siyuan Shen, Langwen Huang, Marcin Chrapek, Timo Schneider, Jai Dayal, Manisha Gajbe, Robert Wisniewski, Torsten Hoefler

**来源：** SC 2024，pp. 1004–1021；[DOI](https://doi.org/10.1109/SC41406.2024.00070)

## 英文摘要

The shift towards high-bandwidth networks driven by AI workloads in data centers and HPC clusters has unintentionally aggravated network latency, adversely affecting the performance of communication-intensive HPC applications. As large-scale applications often exhibit significant differences in their network latency tolerance, it is crucial to determine the extent of network latency an application can withstand without significant performance degradation. Current approaches often rely on specialized hardware or simulators, which can be inflexible and time-consuming. We introduce LLAMP, a novel toolchain that offers an efficient analytical approach to evaluating HPC applications’ network latency tolerance using the LogGPS model and linear programming. Through our validation on a variety of MPI applications such as LULESH and MILC, we demonstrate our tool’s high accuracy, with relative prediction errors below 2%. Additionally, we include a case study of the ICON weather and climate model to illustrate LLAMP’s broad applicability in evaluating collective algorithms and network topologies.

## 中文摘要

由数据中心和 HPC 集群中 AI 工作负载驱动的高带宽网络转变，无意中加剧了网络延迟，对通信密集型 HPC 应用的性能造成不利影响。由于大规模应用在网络延迟容忍度上常呈现显著差异，因此确定应用在不出现显著性能下降的情况下所能承受的网络延迟程度至关重要。当前方法通常依赖专用硬件或模拟器，这可能缺乏灵活性且耗时。我们推出 LLAMP，这是一种新颖的工具链，它使用 LogGPS 模型和线性规划，提供一种高效的分析方法来评估 HPC 应用的网络延迟容忍度。通过在 LULESH 和 MILC 等多种 MPI 应用上的验证，我们证明了该工具的高精度，相对预测误差低于 2%。此外，我们还包含 ICON 天气与气候模型的案例研究，以说明 LLAMP 在评估集合通信算法和网络拓扑方面的广泛适用性。

## 英文关键词

Network latency tolerance, linear programming, MPI applications, high-performance computing

## 中文关键词

网络延迟容忍度；线性规划；MPI 应用；高性能计算

[返回 Performance Modeling](index.md) · [SC 2024 主页](../index.md)
