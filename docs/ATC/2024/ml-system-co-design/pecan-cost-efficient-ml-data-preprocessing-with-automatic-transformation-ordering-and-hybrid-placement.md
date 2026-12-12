---
title: "Pecan: Cost-Efficient ML Data Preprocessing with Automatic Transformation Ordering and Hybrid Placement"
description: "ATC 2024 · ML-System Co-Design · Pecan：具备自动变换排序与混合放置的低成本 ML 数据预处理"
tags:
  - "ATC2024"
  - "data preprocessing"
  - "ML training"
  - "transformation ordering"
---

# Pecan: Cost-Efficient ML Data Preprocessing with Automatic Transformation Ordering and Hybrid Placement

**中文标题：** Pecan：具备自动变换排序与混合放置的低成本 ML 数据预处理

**所属 Session：** [ML-System Co-Design](index.md) · [ATC 2024](../index.md)

**作者：** Dan Graur, Oto Mraz, Muyu Li, Sepehr Pourghannad, Chandramohan A. Thekkath, Ana Klimovic

**来源：** ATC 2024，pp. 649–666；[官方页面](https://www.usenix.org/conference/atc24/presentation/graur)

## 英文摘要

Input data preprocessing is a common bottleneck in machine learning (ML) jobs, that can significantly increase training time and cost as expensive GPUs or TPUs idle waiting for input data. Previous work has shown that offloading data preprocessing to remote CPU servers successfully alleviates data stalls and improves training time. However, remote CPU workers in disaggregated data processing systems comprise a significant fraction of total training costs. Meanwhile, current disaggregated solutions often underutilize CPU and DRAM resources available on ML accelerator nodes. We propose two approaches to alleviate ML input data stalls while minimizing costs. First, we dynamically schedule data preprocessing workers on ML accelerator host resources to minimize the number of remote CPU workers needed to achieve peak data ingestion bandwidth. Second, we analyze the characteristics of input pipelines and automatically reorder transformations to increase data preprocessing worker throughput. We observe that relaxing commutativity increases throughput while maintaining high model accuracy for a variety of ML data pipelines. We build Pecan, an ML data preprocessing service that automates data preprocessing worker placement and transformation reordering decisions. Pecan reduces preprocessing costs by 87% on average and total training costs by up to 60% compared to training with state-of-the-art disaggregated data preprocessing and total training costs by 55% on average compared to collocated data preprocessing.

## 中文摘要

输入数据预处理是机器学习（ML）作业中的常见瓶颈，它会显著增加训练时间与成本，因为昂贵的 GPU 或 TPU 会空闲等待输入数据。已有工作表明，把数据预处理卸载到远程 CPU 服务器可以成功缓解数据停顿并改善训练时间。然而，在分解式数据处理系统中，远程 CPU 工作节点占总训练成本的相当大一部分。同时，当前的分解式方案往往未充分利用 ML 加速器节点上可用的 CPU 与 DRAM 资源。我们提出两种方法，在最小化成本的同时缓解 ML 输入数据停顿。第一，我们动态地把数据预处理工作节点调度到 ML 加速器主机资源上，以最小化达到峰值数据摄取带宽所需的远程 CPU 工作节点数量。第二，我们分析输入流水线的特性并自动重排变换次序，以提升数据预处理工作节点的吞吐量。我们观察到，对多种 ML 数据流水线而言，放宽交换律（commutativity）可在保持模型高精度的同时提升吞吐量。我们构建了 Pecan，一个自动化数据预处理工作节点放置与变换重排决策的 ML 数据预处理服务。与采用最先进的分解式数据预处理的训练相比，Pecan 平均降低预处理成本 87%，并把总训练成本最多降低 60%；与同址（collocated）数据预处理相比，平均降低总训练成本 55%。

## 英文关键词

data preprocessing ; ML training ; transformation ordering ; hybrid placement ; disaggregated data processing

## 中文关键词

数据预处理；ML 训练；变换排序；混合放置；分解式数据处理

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
