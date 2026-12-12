---
title: "λFS:: A Scalable and Elastic Distributed File System Metadata Service using Serverless Functions"
description: "ASPLOS 2024 · Session 4B · λFS：使用无服务器函数构建的可扩展弹性分布式文件系统元数据服务"
tags:
  - "ASPLOS2024"
  - "metadata service"
  - "serverless computing"
  - "FaaS"
---

# λFS:: A Scalable and Elastic Distributed File System Metadata Service using Serverless Functions

**中文标题：** λFS：使用无服务器函数构建的可扩展弹性分布式文件系统元数据服务

**所属 Session：** [Session 4B](index.md) · [ASPLOS 2024](../index.md)

**作者：** Benjamin Carver, Runzhou Han, Jingyuan Zhang, Mai Zheng, Yue Cheng

**来源：** ASPLOS 2024 第 4 卷，pp. 394–411；[DOI](https://doi.org/10.1145/3623278.3624765)

## 英文摘要

The metadata service (MDS) sits on the critical path for distributed file system (DFS) operations, and therefore it is key to the overall performance of a large-scale DFS. Common “serverful” MDS architectures, such as a single server or cluster of servers, have a significant shortcoming: either they are not scalable, or they make it difficult to achieve an optimal balance of performance, resource utilization, and cost. A modern MDS requires a novel architecture that addresses this shortcoming. To this end, we design and implement λFS, an elastic, high-performance metadata service for large-scale DFSes. λFS scales a DFS metadata cache elastically on a FaaS (Function-as-a-Service) platform and synthesizes a series of techniques to overcome the obstacles that are encountered when building large, stateful, and performance-sensitive applications on FaaS platforms. λFS takes full advantage of the unique benefits offered by FaaS—elastic scaling and massive parallelism—to realize a highly-optimized metadata service capable of sustaining up to 4.13× higher throughput, 90.40% lower latency, 85.99% lower cost, 3.33× better performance-per-cost, and better resource utilization and efficiency than a state-of-the-art DFS for an industrial workload.

## 中文摘要

元数据服务（MDS）位于分布式文件系统（DFS）操作的关键路径上，因此它对大规模 DFS 的整体性能至关重要。常见的“有服务器”（serverful）MDS 架构，例如单台服务器或服务器集群，存在一个显著缺陷：它们要么不可扩展，要么难以在性能、资源利用率与成本之间取得最优平衡。现代 MDS 需要一种新架构来弥补这一缺陷。为此，我们设计并实现了 λFS，一个面向大规模 DFS 的弹性、高性能元数据服务。λFS 在 FaaS（Function-as-a-Service，函数即服务）平台上弹性伸缩 DFS 元数据缓存，并综合一系列技术来克服在 FaaS 平台上构建大型、有状态且性能敏感的应用时所遇到的障碍。λFS 充分利用 FaaS 所提供的独特优势——弹性伸缩与大规模并行——实现了一个高度优化的元数据服务，对于某个工业界工作负载，它能够维持最高 4.13× 的吞吐量、降低 90.40% 的延迟、降低 85.99% 的成本、获得 3.33× 更好的性能成本比，并相比最先进的 DFS 具有更好的资源利用率与效率。

## 英文关键词

metadata service ; serverless computing ; FaaS ; distributed file system ; elastic scaling

## 中文关键词

元数据服务；无服务器计算；FaaS；分布式文件系统；弹性伸缩

[返回 Session 4B](index.md) · [ASPLOS 2024 主页](../index.md)