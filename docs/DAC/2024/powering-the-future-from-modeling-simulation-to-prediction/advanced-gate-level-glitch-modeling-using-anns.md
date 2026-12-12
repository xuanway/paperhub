---
title: "Advanced gate-level glitch modeling using ANNs"
description: "DAC 2024 · Powering the Future: From Modeling, Simulation to Prediction · 使用人工神经网络的高级门级毛刺建模"
tags:
  - "DAC2024"
  - "Machine Learning"
  - "Neural Networks"
  - "Multiple Input Switching"
---

# Advanced gate-level glitch modeling using ANNs

**中文标题：** 使用人工神经网络的高级门级毛刺建模

**所属 Session：** [Powering the Future: From Modeling, Simulation to Prediction](index.md) · [DAC 2024](../index.md)

**作者：** Anastasis Vagenas, Dimitrios Garyfallou, Nestor Evmorfopoulos, George Stamoulis

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a40；[DOI](https://doi.org/10.1145/3649329.3657351)

## 英文摘要

Multiple Input Switching (MIS) effects commonly induce undesired glitch pulses at the output of CMOS gates, potentially leading to circuit malfunction and significant power consumption. Thus, accurate and efficient glitch modeling is crucial for the design of high-performance, low-power, and reliable ICs. In this work, we present a new gate-level approach for modeling glitch effects under MIS. Unlike previous studies, we leverage efficient Machine Learning (ML) techniques to accurately estimate the glitch shape characteristics, propagation delay, and power consumption. To this end, we evaluate various ML engines and explore different Artificial Neural Network (ANN) architectures. Moreover, we introduce a seamless workflow to integrate our ANNs into existing standard cell libraries, striking an optimal balance between model size and accuracy in gate-level glitch modeling. Experimental evaluation on gates implemented in 7 nm FinFET technology demonstrates that the proposed models achieve an average error of 2.19% against SPICE simulation while maintaining a minimal memory footprint.

## 中文摘要

多输入切换（Multiple Input Switching，MIS）效应通常会在 CMOS 门输出端引发非期望的毛刺脉冲，可能导致电路功能失效并带来显著的功耗。因此，准确且高效的毛刺建模对于设计高性能、低功耗且高可靠的集成电路（IC）至关重要。在本工作中，我们提出一种新的门级方法来对 MIS 下的毛刺效应进行建模。与以往研究不同，我们利用高效的机器学习（ML）技术来准确估计毛刺形状特征、传播延迟与功耗。为此，我们评估了多种 ML 引擎，并探索了不同的人工神经网络（ANN）结构。此外，我们引入一套无缝工作流，将我们的 ANN 集成到现有标准单元库中，在门级毛刺建模的模型大小与精度之间取得最佳平衡。在采用 7 nm FinFET 工艺实现的门上进行的实验评估表明，所提出的模型相对 SPICE 仿真的平均误差为 2.19%，同时保持极小的内存占用。

## 英文关键词

Machine Learning ; Neural Networks ; Multiple Input Switching ; Glitch ; Timing

## 中文关键词

机器学习；神经网络；多输入切换；毛刺；时序

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
