---
title: "Flame: A Centralized Cache Controller for Serverless Computing"
description: "ASPLOS 2024 · Session 4B · Flame：面向无服务器计算的集中式缓存控制器"
tags:
  - "ASPLOS2024"
  - "serverless computing"
  - "coldstart"
  - "function caching"
---

# Flame: A Centralized Cache Controller for Serverless Computing

**中文标题：** Flame：面向无服务器计算的集中式缓存控制器

**所属 Session：** [Session 4B](index.md) · [ASPLOS 2024](../index.md)

**作者：** Yanan Yang, Laiping Zhao, Yiming Li, Shihao Wu, Yuechan Hao, Yuchi Ma, Keqiu Li

**来源：** ASPLOS 2024 第 4 卷，pp. 153–168；[DOI](https://doi.org/10.1145/3623278.3624769)

## 英文摘要

Caching function is a promising way to mitigate coldstart overhead in serverless computing. However, as caching also increases the resource cost significantly, how to make caching decisions is still challenging. We find that the prior “local cache control” designs are insufficient to achieve high cache efficiency due to the workload skewness across servers. In this paper, inspired by the idea of software defined network management, we propose Flame, an efficient cache system to manage cached functions with a “centralized cache control” design. By decoupling the cache control plane from local servers and setting up a separate centralized controller, Flame is able to make caching decisions considering a global view of cluster status, enabling the optimized cache-hit ratio and resource efficiency. We evaluate Flame with real-world workloads and the evaluation results show that it can reduce the cache resource usage by 36% on average while improving the coldstart ratio by nearly 7× than the state-of-the-art method.

## 中文摘要

缓存函数是缓解无服务器计算中冷启动开销的一种有前景的方法。然而，由于缓存也会显著增加资源成本，如何做出缓存决策仍然具有挑战性。我们发现，由于各服务器之间工作负载的偏斜（skewness），此前的“本地缓存控制”设计不足以实现高缓存效率。本文受软件定义网络管理思想的启发，提出 Flame，一个采用“集中式缓存控制”设计来管理已缓存函数的高效缓存系统。通过将缓存控制平面从本地服务器解耦并建立独立的集中式控制器，Flame 能够在考虑集群状态全局视图的情况下做出缓存决策，从而实现优化的缓存命中率和资源效率。我们用真实工作负载评估 Flame，评估结果表明，相比最先进方法，它平均可将缓存资源用量降低 36%，同时将冷启动比例改善近 7×。

## 英文关键词

serverless computing ; coldstart ; function caching ; centralized cache control ; resource efficiency

## 中文关键词

无服务器计算；冷启动；函数缓存；集中式缓存控制；资源效率

[返回 Session 4B](index.md) · [ASPLOS 2024 主页](../index.md)