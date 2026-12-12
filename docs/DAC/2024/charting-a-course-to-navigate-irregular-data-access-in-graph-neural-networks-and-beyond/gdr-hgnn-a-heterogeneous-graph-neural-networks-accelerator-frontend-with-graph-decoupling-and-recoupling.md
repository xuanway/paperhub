---
title: "GDR-HGNN: A Heterogeneous Graph Neural Networks Accelerator Frontend with Graph Decoupling and Recoupling"
description: "DAC 2024 · Charting a Course to Navigate Irregular Data Access in Graph Neural Networks and Beyond! · GDR-HGNN：一种采用图解耦与重耦合的异构图神经网络加速器前端"
tags:
  - "DAC2024"
  - "Heterogeneous Graph Neural Network"
  - "Hardware Accelerator"
  - "buffer thrashing"
---

# GDR-HGNN: A Heterogeneous Graph Neural Networks Accelerator Frontend with Graph Decoupling and Recoupling

**中文标题：** GDR-HGNN：一种采用图解耦与重耦合的异构图神经网络加速器前端

**所属 Session：** [Charting a Course to Navigate Irregular Data Access in Graph Neural Networks and Beyond!](index.md) · [DAC 2024](../index.md)

**作者：** Runzhen Xue, Mingyu Yan, Dengke Han, Yihan Teng, Zhimin Tang, Xiaochun Ye, Dongrui Fan

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a4；[DOI](https://doi.org/10.1145/3649329.3656540)

## 英文摘要

Heterogeneous Graph Neural Networks (HGNNs) have broadened the applicability of graph representation learning to heterogeneous graphs. However, the irregular memory access pattern of HGNNs leads to the buffer thrashing issue in HGNN accelerators. In this work, we identify an opportunity to address buffer thrashing in HGNN acceleration through an analysis of the topology of heterogeneous graphs. To harvest this opportunity, we propose a graph restructuring method and map it into a hardware frontend named GDR-HGNN. GDR-HGNN dynamically restructures the graph on the fly to enhance data locality for HGNN accelerators. Experimental results demonstrate that, with the assistance of GDR-HGNN, a leading HGNN accelerator achieves an average speedup of 14.6× and 1.78× compared to the state-of-the-art software framework running on A100 GPU and itself, respectively.

## 中文摘要

异构图神经网络（HGNN）将图表示学习的适用范围拓展到异构图。然而，HGNN 非规则的内存访问模式导致 HGNN 加速器中出现缓冲区颠簸（buffer thrashing）问题。在本工作中，我们通过分析异构图的拓扑结构，发现了在 HGNN 加速中解决缓冲区颠簸的机会。为把握这一机会，我们提出一种图重构方法，并将其映射为名为 GDR-HGNN 的硬件前端。GDR-HGNN 在运行过程中动态重构图，以提升 HGNN 加速器的数据局部性。实验结果表明，在 GDR-HGNN 的辅助下，一款领先的 HGNN 加速器相比运行于 A100 GPU 上的最先进软件框架以及其自身分别取得平均 14.6× 和 1.78× 的加速。

## 英文关键词

Heterogeneous Graph Neural Network ; Hardware Accelerator ; buffer thrashing ; graph restructuring ; data locality

## 中文关键词

异构图神经网络；硬件加速器；缓冲区颠簸；图重构；数据局部性

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
