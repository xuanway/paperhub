---
title: "RainbowCake: Mitigating Cold-starts in Serverless with Layer-wise Container Caching and Sharing"
description: "ASPLOS 2024 · Session 4B · RainbowCake：以分层容器缓存与共享缓解无服务器中的冷启动"
tags:
  - "ASPLOS2024"
  - "Serverless Computing"
  - "Container Caching"
  - "Container Sharing"
---

# RainbowCake: Mitigating Cold-starts in Serverless with Layer-wise Container Caching and Sharing

**中文标题：** RainbowCake：以分层容器缓存与共享缓解无服务器中的冷启动

**所属 Session：** [Session 4B](index.md) · [ASPLOS 2024](../index.md)

**作者：** Hanfei Yu, Rohan Basu Roy, Christian Fontenot, Devesh Tiwari, Jian Li, Hong Zhang, Hao Wang, Seung-Jong Park

**来源：** ASPLOS 2024 第 1 卷，pp. 335–350；[DOI](https://doi.org/10.1145/3617232.3624871)

## 英文摘要

Serverless computing has grown rapidly as a new cloud computing paradigm that promises ease-of-management, cost-efficiency, and auto-scaling by shipping functions via self-contained virtualized containers. Unfortunately, serverless computing suffers from severe cold-start problems—starting containers incurs non-trivial latency. Full container caching is widely applied to mitigate cold-starts, yet has recently been outperformed by two lines of research: partial container caching and container sharing. However, either partial container caching or container sharing techniques exhibit their drawbacks. Partial container caching effectively deals with burstiness while leaving cold-start mitigation halfway; container sharing reduces cold-starts by enabling containers to serve multiple functions while suffering from excessive memory waste due to over-packed containers. This paper proposes RainbowCake, a layer-wise container pre-warming and keep-alive technique that effectively mitigates cold-starts with sharing awareness at minimal waste of memory. With structured container layers and sharing-aware modeling, RainbowCake is robust and tolerant to invocation bursts. We seize the opportunity of container sharing behind the startup process of standard container techniques. RainbowCake breaks the container startup process of a container into three stages and manages different container layers individually. We develop a sharing-aware algorithm that makes event-driven layer-wise caching decisions in real-time. Experiments on OpenWhisk clusters with real-world workloads show that RainbowCake reduces 68% function startup latency and 77% memory waste compared to state-of-the-art solutions.

## 中文摘要

无服务器计算作为新的云计算范式迅速成长，它通过以自包含的虚拟化容器交付函数，承诺易管理、成本高效与自动伸缩。不幸的是，无服务器计算遭受严重的冷启动问题——启动容器会带来不可忽视的延迟。完全容器缓存被广泛用于缓解冷启动，但近来已被两条研究路线超越：部分容器缓存与容器共享。然而，部分容器缓存或容器共享技术各自都有缺点。部分容器缓存能有效应对突发性，但冷启动缓解只完成了一半；容器共享通过使容器服务多个函数来减少冷启动，但因容器过度打包而遭受过多的内存浪费。本文提出 RainbowCake，一种分层容器预热与保活技术，它在感知共享的前提下以最小的内存浪费有效缓解冷启动。借助结构化的容器层与共享感知建模，RainbowCake 对调用突发具有健壮性与容忍性。我们抓住了标准容器技术启动过程背后容器共享的机会。RainbowCake 将容器的启动过程拆分为三个阶段，并分别管理不同的容器层。我们开发了一种共享感知算法，可实时做出事件驱动的分层缓存决策。在 OpenWhisk 集群上使用真实工作负载的实验表明，相比最先进的方案，RainbowCake 将函数启动延迟降低 68%，内存浪费降低 77%。

## 英文关键词

Serverless Computing ; Container Caching ; Container Sharing ; Cold-start

## 中文关键词

无服务器计算；容器缓存；容器共享；冷启动

[返回 Session 4B](index.md) · [ASPLOS 2024 主页](../index.md)