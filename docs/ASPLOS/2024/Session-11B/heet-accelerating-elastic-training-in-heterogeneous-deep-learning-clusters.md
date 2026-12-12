---
title: "Heet: Accelerating Elastic Training in Heterogeneous Deep Learning Clusters"
description: "ASPLOS 2024 · Session 11B · Heet：异构深度学习集群中加速弹性训练"
tags:
  - "ASPLOS2024"
  - "heterogeneous GPU clusters"
  - "elastic training"
  - "scaling efficiency"
---

# Heet: Accelerating Elastic Training in Heterogeneous Deep Learning Clusters

**中文标题：** Heet：异构深度学习集群中加速弹性训练

**所属 Session：** [Session 11B](index.md) · [ASPLOS 2024](../index.md)

**作者：** Zizhao Mo, Huanle Xu, Chengzhong Xu

**来源：** ASPLOS 2024 第 2 卷，pp. 499–513；[DOI](https://doi.org/10.1145/3620665.3640375)

## 英文摘要

Modern GPU clusters inherently exhibit heterogeneity, encompassing various aspects such as computation and communication. This heterogeneity poses a significant challenge for the elastic scheduling of deep learning workloads. Unfortunately, existing elastic schedulers often overlook the impact of heterogeneity on scaling efficiency, resulting in considerably prolonged job completion times. In this paper, we present Heet, a new Heterogeneity-aware system explicitly developed for elastic training in DL clusters. Heet addresses two critical issues. First, it utilizes a 3-D collaborative filtering method to accurately measure the scaling efficiency of all elastic configurations on heterogeneous hosts, substantially reducing profiling overhead. Second, Heet introduces a unique price function to effectively balance scaling efficiency and scheduling efficiency. Building upon this function, Heet incorporates a scalable mechanism that employs minimum-weight full bipartite matching and opportunistic resource trading to generate dynamic scheduling decisions. Evaluations conducted on cloud clusters and large-scale simulations demonstrate that Heet can reduce job completion time by up to 2.46× compared to existing solutions.

## 中文摘要

现代 GPU 集群本质上存在异构性，涵盖计算与通信等多个方面。这种异构性给深度学习工作负载的弹性调度带来了重大挑战。不幸的是，现有的弹性调度器往往忽视异构性对扩展效率的影响，导致作业完成时间被显著拉长。本文提出 Heet，一个专为深度学习集群中的弹性训练而设计的、全新的异构感知系统。Heet 解决两个关键问题。第一，它采用三维协同过滤方法，准确度量异构主机上所有弹性配置的扩展效率，大幅降低性能剖析（profiling）开销。第二，Heet 引入一种独特的定价函数，以有效平衡扩展效率与调度效率。基于该函数，Heet 集成了一个可扩展机制，采用最小权完全二分图匹配与机会式资源交易来生成动态调度决策。在云集群与大规模仿真上的评估表明，与现有方案相比，Heet 可将作业完成时间减少多达 2.46×。

## 英文关键词

heterogeneous GPU clusters ; elastic training ; scaling efficiency ; bipartite matching ; resource trading

## 中文关键词

异构 GPU 集群；弹性训练；扩展效率；二分图匹配；资源交易

[返回 Session 11B](index.md) · [ASPLOS 2024 主页](../index.md)