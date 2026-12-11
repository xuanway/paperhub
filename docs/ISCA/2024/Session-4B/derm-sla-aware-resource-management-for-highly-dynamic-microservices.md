---
title: "Derm: SLA-aware Resource Management for Highly Dynamic Microservices"
description: "ISCA 2024 · Session 4B · Derm：面向高度动态微服务的 SLA 感知资源管理"
tags:
  - "ISCA2024"
  - "Dynamic Microservice Graph"
  - "Resource Scaling"
  - "Uncertainty"
---

# Derm: SLA-aware Resource Management for Highly Dynamic Microservices

**中文标题：** Derm：面向高度动态微服务的 SLA 感知资源管理

**所属 Session：** [Session 4B](index.md) · [ISCA 2024](../index.md)

**作者：** Liao Chen, Shutian Luo, Chenyu Lin, Zizhao Mo, Huanle Xu, Kejiang Ye, Chengzhong Xu

**来源：** ISCA 2024，pp. 424–436；[DOI](https://doi.org/10.1109/ISCA59077.2024.00039)

## 英文摘要

Ensuring efficient resource allocation while providing service level agreement (SLA) guarantees for end-to-end (E2E) latency is crucial for microservice applications. Although existing studies have made significant contributions towards achieving this objective, they primarily concentrate on static graphs. However, microservice graphs are inherently dynamic during run-time in production environments, necessitating more effective and scalable resource management solutions. In this paper, we present Derm, a new resource management system designed for microservice applications with highly dynamic graphs. Our principal finding is that prioritizing different microservice graphs can lead to a substantial reduction in resource allocation. To take advantage of this opportunity, we develop three main components. The first is a performance model that describes uncertainties of microservice latency through a conditional exponential distribution. The second is a probabilistic quantification of the dynamics of microservice graphs. The third is an optimization method for adjusting the resource allocation of microservices to minimize resource usage. We evaluate Derm in our cluster using real microservice benchmarks and production traces. The results highlight that Derm reduces the resource usage by 68.4% and lowers SLA violation probability by 6.7×, compared to existing approaches.

## 中文摘要

对微服务应用而言，在保证端到端（E2E）时延的服务等级协议（SLA）的同时实现高效的资源分配至关重要。尽管已有研究为实现该目标做出了重要贡献，但它们主要关注静态图。然而在生产环境中，微服务图在运行期间本质上是动态变化的，因此需要更有效、更具可扩展性的资源管理方案。本文提出 Derm，一种面向具有高度动态图的微服务应用而设计的新型资源管理系统。我们的主要发现是：对不同微服务图区分优先级可以显著减少资源分配量。为利用这一机会，我们开发了三个主要组成部分。第一个是通过条件指数分布刻画微服务时延不确定性的性能模型。第二个是对微服务图动态性的概率化量化方法。第三个是用于调整微服务资源分配以最小化资源使用的优化方法。我们在自建集群中使用真实的微服务基准与生产 trace 对 Derm 进行评估。结果表明，与现有方法相比，Derm 将资源使用量降低 68.4%，并将 SLA 违约概率降低 6.7×。

## 英文关键词

Dynamic Microservice Graph; Resource Scaling; Uncertainty

## 中文关键词

动态微服务图；资源伸缩；不确定性

[返回 Session 4B](index.md) · [ISCA 2024 主页](../index.md)
