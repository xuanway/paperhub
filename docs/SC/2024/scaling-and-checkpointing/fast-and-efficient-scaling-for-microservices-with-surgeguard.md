---
title: "Fast and Efficient Scaling For Microservices with SurgeGuard"
description: "SC 2024 · Scaling and Checkpointing · SurgeGuard：面向微服务的快速高效扩缩容"
tags:
  - "SC2024"
  - "Cloud Computing"
  - "Fault-Tolerance, Reliability, Maintainability, and Adaptability"
  - "Heterogeneous Computing"
---

# Fast and Efficient Scaling For Microservices with SurgeGuard

**中文标题：** SurgeGuard：面向微服务的快速高效扩缩容

**所属 Session：** [Scaling and Checkpointing](index.md) · [SC 2024](../index.md)

**作者：** Anyesha Ghosh, Neeraja J. Yadwadkar, Mattan Erez

**来源：** SC 2024，pp. 1553–1567；[DOI](https://doi.org/10.1109/SC41406.2024.00103)

## 英文摘要

The microservice architecture is increasingly popular for flexible, large-scale online applications. However, existing resource management mechanisms incur high latency in detecting Quality of Service (QoS) violations, and hence, fail to allocate resources effectively under commonly-observed varying load conditions. This results in over-allocation coupled with a late response that increase both the total cost of ownership and the magnitude of each QoS violation event. We present SurgeGuard, a decentralized resource controller for microservice applications specifically designed to guard application QoS during surges in load and network latency. SurgeGuard uses the key insight that for rapid detection and effective management of QoS violations, the controller must be aware of any available slack in latency and communication patterns between microservices within a task-graph. Our experiments show that for the workloads in DeathStarBench, SurgeGuard on average reduces the combined violation magnitude and duration by 61.1% and 93.7%, respectively, compared to the well-known Parties and Caladan algorithms, and requires 8% fewer resources than Parties.

## 中文摘要

微服务架构在灵活的大规模在线应用中日益流行。然而，现有的资源管理机制在检测服务质量（QoS）违例时延迟较高，因而无法在常见的变化负载条件下有效分配资源。这导致过度分配加上响应滞后，既增加了总拥有成本，也放大了每次 QoS 违例的严重程度。我们提出 SurgeGuard，一种面向微服务应用的去中心化资源控制器，专门用于在负载和网络延迟激增期间守护应用 QoS。SurgeGuard 的关键洞见是：为了快速检测并有效管理 QoS 违例，控制器必须了解任务图内各微服务之间在延迟和通信模式上的任何可用松弛量。我们的实验表明，对于 DeathStarBench 中的工作负载，与著名的 Parties 和 Caladan 算法相比，SurgeGuard 平均将综合违例程度和持续时间分别降低 61.1% 和 93.7%，并且所需资源比 Parties 少 8%。

## 英文关键词

Cloud computing, microservices, serverless, quality-of-service, resource management, datacenters

## 中文关键词

云计算；微服务；无服务器；服务质量；资源管理；数据中心

[返回 Scaling and Checkpointing](index.md) · [SC 2024 主页](../index.md)
