---
title: "MINOS: Distributed Consistency and Persistency Protocol Implementation & Offloading to SmartNICs"
description: "HPCA 2024 · Datacenter & Networks"
tags:
  - "HPCA2024"
  - "Datacenter & Networks"
---

# MINOS: Distributed Consistency and Persistency Protocol Implementation & Offloading to SmartNICs

**作者：** Antonis Psistakis, Josep Torrellas（University of Illinois Urbana-Champaign）；Fabien Chaix（FORTH, Greece）

**会议：** HPCA 2024，pp. 937–953；[DOI](https://doi.org/10.1109/HPCA57654.2024.00076)

---

## 中文标题

MINOS：分布式一致性与持久性协议的实现及其向 SmartNIC 的卸载

## 英文摘要

To enable high-performance, programmable, and resilient distributed systems, Distributed Data Persistency (DDP) models provide specific data consistency and persistency guarantees. Since these models target leaderless systems (i.e., systems where any node can initiate requests), they deliver high performance and are scalable. However, they are also more complex. In this paper, we develop detailed distributed algorithms for DDP models. They support Linearizable consistency with five different types of persistency. We call these algorithms MINOS-Baseline (MINOS-B) and evaluate them on a 5-node distributed machine. Additionally, to improve performance, we also redesign the algorithms to offload them to a new SmartNIC architecture. The resulting system is called MINOS-Offload (MINOS-O). The MINOS-O SmartNIC introduces optimizations such as selective data coherence in hardware between host and SmartNIC, message batching, and message broadcasting. Our evaluation shows that offloading is very beneficial. It substantially reduces request latency and increases request throughput for various workloads and number of nodes. For example, compared to MINOS-B, MINOS-O reduces the average end-to-end latency of two microservice functions by 35%.

## 中文摘要

为构建高性能、可编程且具备韧性的分布式系统，分布式数据持久性（Distributed Data Persistency，DDP）模型提供特定的数据一致性与持久性保证。由于这些模型面向无主（leaderless）系统——即任意节点均可发起请求的系统——它们兼具高性能与可扩展性；然而也更为复杂。本文为 DDP 模型开发了详细的分布式算法，支持可线性化一致性（Linearizable consistency）以及五种不同类型的持久性。我们将这些算法称为 MINOS-Baseline（MINOS-B），并在一个 5 节点分布式机器上进行评估。此外，为提升性能，我们重新设计了算法，将其卸载到一种新的 SmartNIC 架构上，所得系统称为 MINOS-Offload（MINOS-O）。MINOS-O 的 SmartNIC 引入了若干优化，例如主机与 SmartNIC 之间的硬件选择性数据一致性、消息批处理以及消息广播。评估表明，卸载非常有益：对多种工作负载与节点数量，它显著降低了请求时延并提升了请求吞吐。例如，相比 MINOS-B，MINOS-O 将两个微服务函数的平均端到端时延降低 35%。

## 英文关键词

distributed data persistency; linearizable consistency; SmartNIC; offloading; microservices

## 中文关键词

分布式数据持久性；可线性化一致性；SmartNIC；卸载；微服务

[返回 Session 7C](index.md) · [HPCA 2024 主页](../index.md)
