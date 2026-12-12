---
title: "MoteNN: Memory Optimization via Fine-grained Scheduling for Deep Neural Networks on Tiny Devices"
description: "DAC 2024 · Optimizing Both Directions: Better AI Algorithm for Systems and Better Systems for AI · MoteNN：面向微型设备上深度神经网络的细粒度调度内存优化"
tags:
  - "DAC2024"
  - "deep neural networks"
  - "peak memory usage"
  - "operator partitioning"
---

# MoteNN: Memory Optimization via Fine-grained Scheduling for Deep Neural Networks on Tiny Devices

**中文标题：** MoteNN：面向微型设备上深度神经网络的细粒度调度内存优化

**所属 Session：** [Optimizing Both Directions: Better AI Algorithm for Systems and Better Systems for AI](index.md) · [DAC 2024](../index.md)

**作者：** Renze Chen, Zijian Ding, Size Zheng, Meng Li, Yun Liang

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a102；[DOI](https://doi.org/10.1145/3649329.3655922)

## 英文摘要

There has been a growing trend in deploying deep neural networks (DNNs) on tiny devices. However, deploying DNNs on such devices poses significant challenges due to the contradiction between DNNs' substantial memory requirements and the stringent memory constraints of tiny devices. Some prior works incur large latency overhead to save memory and target only simple CNNs, while others employ coarse-grained scheduling for complicated networks, leading to limited memory footprint reduction. This paper proposes MoteNN that performs fine-grained scheduling via operator partitioning on arbitrary DNNs to dramatically reduce peak memory usage with little latency overhead. MoteNN presents a graph representation named Axis Connecting Graph (ACG) to perform operator partition at graph-level efficiently. MoteNN further proposes an algorithm that finds the partition and schedule guided by memory bottlenecks. We evaluate MoteNN using various popular networks and show that MoteNN achieves up to 80% of peak memory usage reduction compared to the state-of-art works with nearly no latency overhead on tiny devices.

## 中文摘要

在微型设备上部署深度神经网络（DNN）已成为日益增长的趋势。然而，由于 DNN 巨大的内存需求与微型设备严格的内存约束之间的矛盾，在此类设备上部署 DNN 面临重大挑战。一些已有工作为节省内存而引入较大的延迟开销，且仅针对简单的 CNN；另一些工作则对复杂网络采用粗粒度调度，导致内存占用缩减有限。本文提出 MoteNN，通过算子划分对任意 DNN 执行细粒度调度，从而在几乎不增加延迟开销的前提下大幅降低峰值内存占用。MoteNN 提出一种名为轴连接图（Axis Connecting Graph，ACG）的图表示，以便在图级别高效地执行算子划分。MoteNN 进一步提出一种由内存瓶颈引导来寻找划分与调度的算法。我们使用多种主流网络对 MoteNN 进行评估，结果表明，与最先进的工作相比，MoteNN 在微型设备上实现了高达 80% 的峰值内存占用缩减，且几乎没有延迟开销。

## 英文关键词

deep neural networks ; peak memory usage ; operator partitioning ; fine-grained scheduling ; tiny devices

## 中文关键词

深度神经网络；峰值内存占用；算子划分；细粒度调度；微型设备

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
