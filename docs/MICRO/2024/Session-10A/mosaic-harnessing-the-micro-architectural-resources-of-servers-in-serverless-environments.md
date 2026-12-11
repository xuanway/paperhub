---
title: "Mosaic: Harnessing the Micro-Architectural Resources of Servers in Serverless Environments"
description: "MICRO 2024 · Session 10A · Mosaic：在无服务器环境中利用服务器的微架构资源"
tags:
  - "MICRO2024"
  - "Cloud Computing"
  - "Serverless Computing"
  - "Hardware Partitioning"
---

# Mosaic: Harnessing the Micro-Architectural Resources of Servers in Serverless Environments

**中文标题：** Mosaic：在无服务器环境中利用服务器的微架构资源

**所属 Session：** [Session 10A](index.md) · [MICRO 2024](../index.md)

**作者：** Jovan Stojkovic, Esha Choukse, Enrique Saurez, Íñigo Goiri, Josep Torrellas

**来源：** MICRO 2024，pp. 1397–1412；[DOI](https://doi.org/10.1109/MICRO61859.2024.00103)

## 英文摘要

With serverless computing, users develop scalable applications using lightweight functions as building blocks, while cloud providers own most of the computing stack, allowing for better resource optimizations. In this paper, we observe that modern server-class processors are inefficiently utilized in serverless environments. Cores perform frequent context switches within function invocations and have a high degree of oversubscription. In such an environment, functions frequently lose their micro-architectural state in stateful hardware structures like caches, TLBs, and branch predictors, causing performance degradation. At the same time, modern processors are dimensioned for the needs of a broad set of applications, rendering them suboptimal for serverless workloads. Based on these insights, we propose Mosaic, an architecture optimized for serverless environments that maintains generality to efficiently support other workloads. Mosaic has two components: (1) MosaicCPU, a processor architecture that efficiently runs both serverless workloads and traditional monolithic applications, and (2) MosaicScheduler, a software stack for serverless systems that maximizes the benefits of MosaicCPU. MosaicCPU slices micro-architectural structures into small chunks and assigns tiles of such chunks to functions. The processor retains the state of functions in their tiles across context switches, thereby improving performance. Furthermore, currently-inactive tiles are set to a low power mode, thereby reducing energy consumption. In addition, MosaicScheduler maximizes efficiency by introducing predictive right-sizing of the per-function tiles, alongside smart scheduling based on the state of the tiles. Overall, compared to conventional server-class processors, Mosaic improves the throughput of serverless workloads by 225% while using 22% less power.

## 中文摘要

在无服务器（serverless）计算中，用户以轻量级函数为构件开发可扩展应用，而云提供商拥有大部分计算栈，从而能更好地优化资源。本文观察到，现代服务器级处理器在无服务器环境中被低效利用：各核在函数调用内部频繁进行上下文切换，且超额订阅程度很高。在这种环境下，函数会频繁丢失其在缓存、TLB 与分支预测器等有状态硬件结构中的微架构状态，造成性能下降。同时，现代处理器的规模是为广泛的应用需求而定制的，对无服务器工作负载而言并不理想。基于这些洞见，我们提出 Mosaic——一种针对无服务器环境优化、同时保持通用性以高效支持其他工作负载的架构。Mosaic 包含两个组件：（1）MosaicCPU，一种既能高效运行无服务器工作负载、又能运行传统单体应用的处理器架构；（2）MosaicScheduler，一套最大化 MosaicCPU 收益的无服务器系统软件栈。MosaicCPU 将微架构结构切分为小块，并把这类小块的瓦片分配给函数。处理器在上下文切换时将这些函数的状态保留在其瓦片中，从而提升性能。此外，当前未激活的瓦片被置入低功耗模式，从而降低能耗。再者，MosaicScheduler 通过引入按函数瓦片的预测式适型（right-sizing），并结合基于瓦片状态的智能调度，最大化效率。总体而言，相比传统服务器级处理器，Mosaic 将无服务器工作负载的吞吐提升 225%，同时功耗降低 22%。

## 英文关键词

Cloud computing; Serverless computing; Hardware partitioning

## 中文关键词

云计算；无服务器计算；硬件划分

[返回 Session 10A](index.md) · [MICRO 2024 主页](../index.md)
