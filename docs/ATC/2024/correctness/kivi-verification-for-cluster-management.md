---
title: "Kivi: Verification for Cluster Management"
description: "ATC 2024 · Correctness · Kivi：面向集群管理的验证"
tags:
  - "ATC2024"
  - "cluster management"
  - "Kubernetes"
  - "model checking"
---

# Kivi: Verification for Cluster Management

**中文标题：** Kivi：面向集群管理的验证

**所属 Session：** [Correctness](index.md) · [ATC 2024](../index.md)

**作者：** Bingzhe Liu, Gangmuk Lim, Ryan Beckett, P. Brighten Godfrey

**来源：** ATC 2024，pp. 509–528；[官方页面](https://www.usenix.org/conference/atc24/presentation/liu-bingzhe)

## 英文摘要

Modern cloud infrastructure is powered by cluster management systems such as Kubernetes and Docker Swarm. While these systems seek to minimize users' operational burden, the complex, dynamic, and non-deterministic nature of these systems makes them hard to reason about, potentially leading to failures ranging from performance degradation to outages. We present Kivi, the first system for verifying controllers and their configurations in cluster management systems. Kivi focuses on the popular system Kubernetes, and models its controllers and events into processes whereby their interleavings are exhaustively checked via model checking. Central to handling autoscaling and large-scale deployments are our modeling optimizations and our design which seeks to find violations in a smaller and reduced topology. We show that Kivi is effective and accurate in finding issues in realistic and complex scenarios and showcase two new issues in Kubernetes controller source code.

## 中文摘要

现代云基础设施由 Kubernetes 与 Docker Swarm 等集群管理系统驱动。虽然这些系统力图把用户的运维负担降到最低，但其复杂、动态且非确定性的特性使它们难以推理，可能导致从性能退化到服务中断等一系列故障。我们提出 Kivi，首个用于验证集群管理系统中控制器及其配置的系统。Kivi 聚焦于流行的 Kubernetes 系统，把其控制器与事件建模为进程，通过模型检验穷尽地检查它们的交错执行。处理自动扩缩容与大规模部署的核心，是我们的建模优化以及力求在更小、更精简的拓扑中发现违规的设计。我们表明 Kivi 在发现真实且复杂场景中的问题方面既有效又准确，并展示了 Kubernetes 控制器源代码中的两个新问题。

## 英文关键词

cluster management ; Kubernetes ; model checking ; verification ; autoscaling

## 中文关键词

集群管理；Kubernetes；模型检验；验证；自动扩缩容

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
