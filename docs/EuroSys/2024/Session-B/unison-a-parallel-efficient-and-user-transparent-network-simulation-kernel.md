---
title: "Unison: A Parallel-Efficient and User-Transparent Network Simulation Kernel"
description: "EuroSys 2024 · Session B · Unison：并行高效且对用户透明的网络仿真内核"
tags:
  - "EuroSys2024"
  - "Network simulation"
  - "Parallel discrete-event simulation"
  - "Data center networks"
---

# Unison: A Parallel-Efficient and User-Transparent Network Simulation Kernel

**中文标题：** Unison：并行高效且对用户透明的网络仿真内核

**所属 Session：** [Session B](index.md) · [EuroSys 2024](../index.md)

**作者：** Songyuan Bai, Hao Zheng, Chen Tian, Xiaoliang Wang, Chang Liu（Nanjing University）；Xin Jin（Peking University）；Fu Xiao（Nanjing University of Posts and Telecommunications）；Qiao Xiang（Xiamen University）；Wanchun Dou, Guihai Chen（Nanjing University）

**来源：** EuroSys 2024，pp. 115–131；[DOI](https://doi.org/10.1145/3627703.3629574)

## 英文摘要

Discrete-event simulation (DES) is a prevalent tool for evaluating network designs. Although DES offers full fidelity and generality, its slow performance limits its application. To speed up DES, many network simulators employ parallel discrete-event simulation (PDES). However, adapting existing network simulation models to PDES requires complex reconfig urations and often yields limited performance improvement. In this paper, we address this gap by proposing a parallel-efficient and user-transparent network simulation kernel, Unison, that adopts fine-grained partition and load-adaptive scheduling optimized for network scenarios. We prototype Unisonbased on ns-3. Existing network simulation models ofns-3 can be seamlessly transitioned to Unison. Testbed experiments on commodity servers demonstrate that Unison can achieve a 40× speedup over DES using 24 CPU cores, and a 10× speedup compared with existing PDES algorithms under the same CPU cores.

## 中文摘要

离散事件仿真（DES）是评估网络设计的常用工具。尽管 DES 具备完全的保真度与通用性，但其运行速度过慢限制了它的应用。为加速 DES，许多网络仿真器采用并行离散事件仿真（PDES）。然而，将现有网络仿真模型适配到 PDES 需要复杂的重新配置，且往往只能带来有限的性能提升。本文针对这一空白提出 Unison：一个并行高效且对用户透明的网络仿真内核，它采用面向网络场景优化的细粒度划分与负载自适应调度。作者基于 ns-3 实现了 Unison 原型，ns-3 现有的网络仿真模型可无缝迁移至 Unison。在通用服务器上的测试床实验表明，Unison 在 24 个 CPU 核上相较 DES 取得 40× 加速，在相同核数下相较现有 PDES 算法取得 10× 加速。

## 英文关键词

Network simulation; Parallel discrete-event simulation; Data center networks

## 中文关键词

网络仿真；并行离散事件仿真；数据中心网络

## 代码与研究制品

- 代码仓库：[https://github.com/NASA-NJU/UNISON-for-ns-3](https://github.com/NASA-NJU/UNISON-for-ns-3)

以上入口来自论文正文或 Artifact 附录。

[返回 Session B](index.md) · [EuroSys 2024 主页](../index.md)
