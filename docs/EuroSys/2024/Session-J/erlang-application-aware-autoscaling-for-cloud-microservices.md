---
title: "Erlang: Application-Aware Autoscaling for Cloud Microservices"
description: "EuroSys 2024 · Session J · Erlang：面向云微服务的应用感知自动伸缩"
tags:
  - "EuroSys2024"
  - "autoscaling"
  - "microservices"
  - "cloud cost"
---

# Erlang: Application-Aware Autoscaling for Cloud Microservices

**中文标题：** Erlang：面向云微服务的应用感知自动伸缩

**所属 Session：** [Session J](index.md) · [EuroSys 2024](../index.md)

**作者：** Vighnesh Sachidananda（Google）；Anirudh Sivaraman（NYU）

**来源：** EuroSys 2024，pp. 888–923；[DOI](https://doi.org/10.1145/3627703.3650084)

## 英文摘要

As cloud applications shift from monoliths to loosely coupled microservices, application developers must decide how many compute resources (e.g., number of replicated containers) to assign to each microservice within an application. This decision affects both (1) the dollar cost to the application developer and (2) the end-to-end latency perceived by the application user. Today, individual microservices are autoscaled independently by adding VMs whenever per-microservice CPU or memory utilization crosses a configurable threshold. However, an application user's end-to-end latency consists of time spent on multiple microservices and each microservice might need a different number of VMs to achieve an overall end-to-end latency. We present Erlang, an autoscaler for microservice-based applications, which collectively allocates VMs to microservices with a global goal of minimizing dollar cost while keeping end-to-end application latency under a given target. Using 5 open-source applications, we compared Erlang to several utilization and machine learning based autoscalers. We evaluate Erlang across different compute settings on Google Kubernetes Engine (GKE) in which users manage compute resources, GKE standard, and a new mode of operation in which the cloud provider manages compute infrastructure, GKE Autopilot. Erlang meets a desired median or tail latency target on 53 of 63 workloads where it provides a cost reduction of 19.3%, on average, over the next cheapest autoscaler. Erlang is the most cost effective autoscaling policy for 48 of these 53 workloads. The cost savings from managing a cluster with Erlang result in Erlang paying for its training cost in a few days. On smaller applications, for which we can exhaustively search microservice configurations, we find that Erlang is optimal for 90% of cases and near optimal otherwise. Code for Erlang is available at https://github.com/vigsachi/erlang.

## 中文摘要

随着云应用从单体架构转向松耦合的微服务，应用开发者必须决定为应用中的每个微服务分配多少计算资源（例如，复制的容器数量）。这一决策会影响两个方面：(1) 应用开发者需要支付的美元成本，以及 (2) 应用用户所感知的端到端时延。如今，单个微服务是通过独立的自动伸缩来应对的：只要某个微服务的 CPU 或内存利用率超过可配置的阈值，就为其增加 VM。然而，应用用户的端到端时延由花在多个微服务上的时间组成，而每个微服务可能需要不同数量的 VM 才能实现整体的端到端时延目标。我们提出 Erlang，一个面向基于微服务的应用的自动伸缩器，它以在保持应用端到端时延不高于给定目标的同时最小化美元成本为全局目标，协同地为各微服务分配 VM。我们使用 5 个开源应用，将 Erlang 与若干基于利用率和基于机器学习的自动伸缩器进行了比较。我们在 Google Kubernetes Engine (GKE) 的不同计算设置下评估 Erlang，包括由用户管理计算资源的 GKE 标准模式，以及由云提供商管理计算基础设施的新运行模式 GKE Autopilot。在 63 个工作负载中，Erlang 在 53 个上达到了期望的中位或尾部时延目标，在这些工作负载上，它比次便宜的自动伸缩器平均降低了 19.3% 的成本。对于这 53 个工作负载中的 48 个，Erlang 是最具成本效益的自动伸缩策略。使用 Erlang 管理集群所带来的成本节省，使得 Erlang 在几天之内就能收回其训练成本。对于较小、因而可以穷举搜索微服务配置的应用，我们发现 Erlang 在 90% 的情况下是最优的，其余情况下也接近最优。Erlang 的代码可在 https://github.com/vigsachi/erlang 获取。

## 英文关键词

autoscaling; microservices; cloud cost; end-to-end latency; resource allocation

## 中文关键词

自动伸缩；微服务；云成本；端到端时延；资源分配

> 原论文未提供 Keywords 字段，以上 5 个关键词依摘要内容选取。

## 代码与研究制品

- 代码仓库：[https://github.com/vigsachi/](https://github.com/vigsachi/)
- 代码仓库：[https://github.com/vigsachi/erlang](https://github.com/vigsachi/erlang)

以上入口来自论文正文或 Artifact 附录。

[返回 Session J](index.md) · [EuroSys 2024 主页](../index.md)
