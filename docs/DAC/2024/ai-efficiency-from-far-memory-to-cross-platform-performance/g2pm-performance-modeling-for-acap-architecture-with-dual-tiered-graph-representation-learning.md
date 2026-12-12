---
title: "GPM: Performance Modeling for ACAP Architecture with Dual-Tiered Graph Representation Learning"
description: "DAC 2024 · AI Efficiency From Far Memory to Cross-Platform Performance · G2PM：基于双层图表示学习的 ACAP 架构性能建模"
tags:
  - "DAC2024"
  - "Modeling"
  - "Graph Neural Network"
  - "Versal ACAP"
---

# GPM: Performance Modeling for ACAP Architecture with Dual-Tiered Graph Representation Learning

**中文标题：** G2PM：基于双层图表示学习的 ACAP 架构性能建模

**所属 Session：** [AI Efficiency From Far Memory to Cross-Platform Performance](index.md) · [DAC 2024](../index.md)

**作者：** Tuo Dai, Bizhao Shi, Guojie Luo

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a13；[DOI](https://doi.org/10.1145/3649329.3655898)

## 英文摘要

Performance estimation is a crucial component in the optimization processes of accelerator development on the Versal ACAP architecture. However, existing approaches present limitations - they are either too slow to facilitate efficient iterations, or they lack the necessary accuracy due to the specific AIE array architecture and two-level programming model of Versal ACAP. To tackle this challenge, we propose G2PM, a performance modeling technique based on a hierarchical graph representation centered on the AIE array. More specifically, we employ a hierarchical graph neural network to identify features of both kernel programs and dataflow programs, taking into account the hardware and software characteristics of the Versal ACAP architecture. In our evaluations, our method demonstrates significant improvements, achieving a mean error rate of less than 1.6% and providing a speed-up factor of 4165× compared to the simulation-based method.

## 中文摘要

性能估计是 Versal ACAP 架构上加速器开发优化流程中的关键组成部分。然而，现有方法存在局限——它们要么太慢而无法支持高效迭代，要么由于 Versal ACAP 特定的 AIE 阵列架构和两级编程模型而缺乏必要的精度。为应对这一挑战，我们提出 G2PM，一种以 AIE 阵列为重心、基于层次化图表示的性能建模技术。更具体地说，我们采用层次化图神经网络来识别内核程序和数据流程序的特征，同时考虑 Versal ACAP 架构的硬件与软件特性。在评估中，我们的方法展现出了显著改进，平均误差率低于 1.6%，并且相较基于仿真的方法提供了 4165× 的加速比。

## 英文关键词

Modeling ; Graph Neural Network ; Versal ACAP ; performance estimation ; AIE array

## 中文关键词

建模；图神经网络；Versal ACAP；性能估计；AIE 阵列

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
