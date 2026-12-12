---
title: "CDA-GNN: A Chain-driven Accelerator for Efficient Asynchronous Graph Neural Network"
description: "DAC 2024 · Charting a Course to Navigate Irregular Data Access in Graph Neural Networks and Beyond! · CDA-GNN：一种面向高效异步图神经网络的链驱动加速器"
tags:
  - "DAC2024"
  - "asynchronous GNN"
  - "chain-driven execution"
  - "chain-aware data caching"
---

# CDA-GNN: A Chain-driven Accelerator for Efficient Asynchronous Graph Neural Network

**中文标题：** CDA-GNN：一种面向高效异步图神经网络的链驱动加速器

**所属 Session：** [Charting a Course to Navigate Irregular Data Access in Graph Neural Networks and Beyond!](index.md) · [DAC 2024](../index.md)

**作者：** Hui Yu, Yu Zhang, Ligang He, Donghao He, Qikun Li, Jin Zhao, Xiaofei Liao, Hai Jin, Lin Gu, Haikun Liu

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a109；[DOI](https://doi.org/10.1145/3649329.3656240)

## 英文摘要

Asynchronous Graph Neural Network (AGNN) has attracted much research attention because it enables faster convergence speed than the synchronous GNN. However, existing software/hardware solutions suffer from redundant computation overhead and excessive off-chip communications for AGNN due to irregular state propagations along the dependency chains between vertices. This paper proposes a chaindriven asynchronous accelerator, CDA-GNN, for efficient AGNN inference. Specifically, CDA-GNN proposes a chaindriven asynchronous execution approach into novel accelerator design to regularize the vertex state propagations for fewer redundant computations and off-chip communications and also designs a chain-aware data caching method to improve data locality for AGNN. We have implemented and evaluated CDA-GNN on a Xilinx Alveo U280 FPGA card. Compared with the cutting-edge software solutions (i.e., Dorylus and AMP) and hardware solutions (i.e., BlockGNN and FlowGNN), CDA-GNN improves the performance of AGNN inference by an average of 1,173x, 182.4x, 10.2x, and 7.9x and saves energy by 2,241x, 242.2x, 12.4x, and 8.9x, respectively.

## 中文摘要

异步图神经网络（AGNN）因其相比同步 GNN 能够实现更快的收敛速度而受到大量研究关注。然而，由于顶点之间沿依赖链的非规则状态传播，现有软硬件方案在 AGNN 中面临冗余计算开销与过多片外通信的问题。本文提出一种链驱动的异步加速器 CDA-GNN，用于高效的 AGNN 推理。具体而言，CDA-GNN 将链驱动异步执行方法引入新颖的加速器设计中，以规整顶点状态传播，从而减少冗余计算与片外通信；同时设计了一种链感知的数据缓存方法，以提升 AGNN 的数据局部性。我们在 Xilinx Alveo U280 FPGA 卡上实现并评估了 CDA-GNN。与前沿软件方案（即 Dorylus 和 AMP）以及硬件方案（即 BlockGNN 和 FlowGNN）相比，CDA-GNN 将 AGNN 推理性能平均分别提升 1,173×、182.4×、10.2× 和 7.9×，并分别节省能耗 2,241×、242.2×、12.4× 和 8.9×。

## 英文关键词

asynchronous GNN ; chain-driven execution ; chain-aware data caching ; FPGA accelerator ; vertex state propagation

## 中文关键词

异步 GNN；链驱动执行；链感知数据缓存；FPGA 加速器；顶点状态传播

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
