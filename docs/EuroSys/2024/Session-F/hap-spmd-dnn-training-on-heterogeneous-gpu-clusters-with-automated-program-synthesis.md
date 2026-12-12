---
title: "HAP: SPMD DNN Training on Heterogeneous GPU Clusters with Automated Program Synthesis"
description: "EuroSys 2024 · Session F · HAP：在异构 GPU 集群上借助自动化程序合成进行 SPMD DNN 训练"
tags:
  - "EuroSys2024"
  - "Distributed system"
  - "Neural networks"
  - "Program synthesis"
---

# HAP: SPMD DNN Training on Heterogeneous GPU Clusters with Automated Program Synthesis

**中文标题：** HAP：在异构 GPU 集群上借助自动化程序合成进行 SPMD DNN 训练

**所属 Session：** [Session F](index.md) · [EuroSys 2024](../index.md)

**作者：** Shiwei Zhang（The University of Hong Kong）；Lansong Diao（Alibaba Group）；Chuan Wu（The University of Hong Kong）；Zongyan Cao, Siyu Wang, Wei Lin（Alibaba Group）

**来源：** EuroSys 2024，pp. 524–541；[DOI](https://doi.org/10.1145/3627703.3629580)

## 英文摘要

Single-Program-Multiple-Data (SPMD) parallelism has recently been adopted to train large deep neural networks (DNNs). Few studies have explored its applicability on heterogeneous clusters, to fully exploit available resources for large model learning. This paper presentsHAP, an automated system designed to expedite SPMD DNN training on heterogeneous clusters. HAP jointly optimizes the tensor sharding strategy, sharding ratios across heterogeneous devices and the communication methods for tensor exchanges for optimized distributed training with SPMD parallelism. We novelly formulate model partitioning as a program synthesis problem, in which we generate a distributed program from scratch on a distributed instruction set that semantically resembles the program designed for a single device, and systematically explore the solution space with an A*-based search algorithm. We derive the optimal tensor sharding ratios by formulating it as a linear programming problem. Additionally, HAP explores tensor communication optimization in a heterogeneous cluster and integrates it as part of the program synthesis process, for automatically choosing optimal collective communication primitives and applying sufficient factor broadcasting technique. Extensive experiments on representative workloads demonstrate thatHAP achieves up to 2.41x speed-upon heterogeneous clusters.

## 中文摘要

单程序多数据（SPMD）并行近来被用于训练大型深度神经网络（DNN）。目前鲜有研究探索它在异构集群上的适用性，以充分利用可用资源进行大模型学习。本文提出 HAP，一个旨在加速异构集群上 SPMD DNN 训练的自动化系统。HAP 联合优化张量分片策略、跨异构设备的分片比例以及用于张量交换的通信方式，从而在 SPMD 并行下实现优化的分布式训练。我们新颖地将模型划分形式化为一个程序合成问题：在其中，我们基于一套分布式指令集从零开始生成一个分布式程序，该指令集在语义上类似于为单个设备设计的程序；并用基于 A* 的搜索算法系统地探索解空间。我们通过将该问题形式化为线性规划问题，推导出最优的张量分片比例。此外，HAP 在异构集群中探索张量通信优化，并将其作为程序合成过程的一部分进行集成，以自动选择最优的集合通信原语并应用充分的因子广播技术。在代表性工作负载上的大量实验表明，HAP 在异构集群上实现了最高 2.41× 的加速。

## 英文关键词

Distributed system; Neural networks; Program synthesis

## 中文关键词

分布式系统；神经网络；程序合成

[返回 Session F](index.md) · [EuroSys 2024 主页](../index.md)
