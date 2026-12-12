---
title: "Fused Sampling and Grouping with Search Space Reduction for Efficient Point Cloud Acceleration"
description: "DAC 2024 · Complexity Matters: Scheduling and Accelerating Data Structures in DNNs · 面向高效点云加速的融合采样与分组及搜索空间缩减"
tags:
  - "DAC2024"
  - "Point cloud"
  - "farthest point sampling"
  - "ball query"
---

# Fused Sampling and Grouping with Search Space Reduction for Efficient Point Cloud Acceleration

**中文标题：** 面向高效点云加速的融合采样与分组及搜索空间缩减

**所属 Session：** [Complexity Matters: Scheduling and Accelerating Data Structures in DNNs](index.md) · [DAC 2024](../index.md)

**作者：** Hyunsung Yoon, Jae-Joon Kim

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a194；[DOI](https://doi.org/10.1145/3649329.3655940)

## 英文摘要

Recently, point-based deep neural networks (DNN) have demonstrated remarkable ability in analyzing point cloud data. However, challenges arise in sampling and grouping layers, particularly in terms of time and energy consumption due to the iterative access and computation of point cloud data for local feature extraction. In this paper, we introduce a Morton code-based data structure which stores point data with the shared upper bits together, enabling sequential access to the points within a specific voxel. We also propose a fused sampling and grouping approach with a reduced search space, which reuses the point data and the calculated distances for the farthest voxel and its neighbors. Additionally, a dedicated hardware architecture is introduced to maximize the efficiency of the proposed optimization technique. Experimental results show that our approach effectively reduces the number of distance calculations and data accesses with negligible accuracy loss, without requiring retraining of the network model.

## 中文摘要

近期，基于点的深度神经网络（DNN）在分析点云数据方面展现出卓越能力。然而，采样层与分组层面临挑战，特别是由于为提取局部特征而迭代地访问与计算点云数据所带来的时间和能耗问题。本文引入一种基于 Morton 码的数据结构，它将共享高位比特的点数据存储在一起，从而能够顺序访问特定体素内的点。我们还提出一种具有缩减搜索空间的融合采样与分组方法，它复用了点数据以及针对最远体素及其邻域所计算的距离。此外，我们引入一种专用硬件架构，以最大化所提优化技术的效率。实验结果表明，我们的方法在可忽略的精度损失下有效减少了距离计算与数据访问的次数，且无需重新训练网络模型。

## 英文关键词

Point cloud ; farthest point sampling ; ball query ; interpolation ; hardware accelerator

## 中文关键词

点云；最远点采样；球查询；插值；硬件加速器

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
