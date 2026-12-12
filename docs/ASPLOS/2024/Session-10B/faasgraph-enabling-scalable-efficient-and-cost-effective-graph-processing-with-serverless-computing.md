---
title: "FaaSGraph: Enabling Scalable, Efficient, and Cost-Effective Graph Processing with Serverless Computing"
description: "ASPLOS 2024 · Session 10B · FaaSGraph：以无服务器计算实现可扩展、高效且高性价比的图处理"
tags:
  - "ASPLOS2024"
  - "Serverless Computing"
  - "Graph Processing"
  - "Resource Sharing"
---

# FaaSGraph: Enabling Scalable, Efficient, and Cost-Effective Graph Processing with Serverless Computing

**中文标题：** FaaSGraph：以无服务器计算实现可扩展、高效且高性价比的图处理

**所属 Session：** [Session 10B](index.md) · [ASPLOS 2024](../index.md)

**作者：** Yushi Liu, Shixuan Sun, Zijun Li, Quan Chen, Sen Gao, Bingsheng He, Chao Li, Minyi Guo

**来源：** ASPLOS 2024 第 2 卷，pp. 385–400；[DOI](https://doi.org/10.1145/3620665.3640361)

## 英文摘要

Graph processing is widely used in cloud services; however, current frameworks face challenges in efficiency and cost-effectiveness when deployed under the Infrastructure-as-a-Service model due to its limited elasticity. In this paper, we present FaaSGraph, a serverless-native graph computing scheme that enables efficient and economical graph processing through the co-design of graph processing frameworks and serverless computing systems. Specifically, we design a data-centric serverless execution model to efficiently power heavy computing tasks. Furthermore, we carefully design a graph processing paradigm to seamlessly cooperate with the data-centric model. Our experiments show that FaaSGraph improves end-to-end performance by up to 8.3X and reduces memory usage by up to 52.4% compared to state-of-the-art IaaS-based methods. Moreover, FaaSGraph delivers steady 99%-ile performance in highly fluctuated workloads and reduces monetary cost by 85.7%.

## 中文摘要

图处理在云服务中被广泛使用；然而，现有框架在基础设施即服务（IaaS）模式下部署时，由于其弹性有限，在效率与成本效益方面面临挑战。本文提出 FaaSGraph，一种无服务器原生的图计算方案，通过图处理框架与无服务器计算系统的协同设计，实现高效且经济的图处理。具体而言，我们设计了一种以数据为中心的无服务器执行模型，以高效支撑重计算任务。此外，我们仔细设计了一种图处理范式，使其与以数据为中心的模型无缝协作。实验表明，与最先进的基于 IaaS 的方法相比，FaaSGraph 将端到端性能提升多达 8.3 倍，并将内存使用降低多达 52.4%。此外，FaaSGraph 在高度波动的负载下仍能提供稳定的 99 分位性能，并将金钱成本降低 85.7%。

## 英文关键词

Serverless Computing ; Graph Processing ; Resource Sharing ; Cold Start

## 中文关键词

无服务器计算；图处理；资源共享；冷启动

[返回 Session 10B](index.md) · [ASPLOS 2024 主页](../index.md)