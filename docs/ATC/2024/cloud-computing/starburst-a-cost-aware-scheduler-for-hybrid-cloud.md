---
title: "Starburst: A Cost-aware Scheduler for Hybrid Cloud"
description: "ATC 2024 · Cloud Computing · Starburst：面向混合云的成本感知调度器"
tags:
  - "ATC2024"
  - "hybrid cloud"
  - "cluster scheduling"
  - "cluster utilization"
---

# Starburst: A Cost-aware Scheduler for Hybrid Cloud

**中文标题：** Starburst：面向混合云的成本感知调度器

**所属 Session：** [Cloud Computing](index.md) · [ATC 2024](../index.md)

**作者：** Michael Luo, Siyuan Zhuang, Suryaprakash Vengadesan, Romil Bhardwaj, Justin Chang, Eric Friedman, Scott Shenker, Ion Stoica

**来源：** ATC 2024，pp. 37–58；[官方页面](https://www.usenix.org/conference/atc24/presentation/luo)

## 英文摘要

To efficiently tackle bursts in job demand, organizations employ hybrid cloud architectures to scale their batch workloads from their private clusters to public cloud. This requires transforming cluster schedulers into cloud-enabled versions to navigate the tradeoff between cloud costs and scheduler objectives such as job completion time (JCT). However, our analysis over production-level traces show that existing cloud-enabled schedulers incur inefficient cost-JCT trade-offs due to low cluster utilization. We present Starburst, a system that maximizes cluster utilization to streamline the cost-JCT tradeoff. Starburst's scheduler dynamically controls jobs' waiting times to improve utilization—it assigns longer waits for large jobs to increase their chances of running on the cluster, and shorter waits to small jobs to increase their chances of running on the cloud. To offer configurability, Starburst provides system administrators a simple waiting budget framework to tune their position on the cost-JCT curve. A departure from traditional cluster schedulers, Starburst operates as a higher-level resource manager over a private cluster and dynamic cloud clusters. Simulations over production-level traces and real-world experiments on a 32-GPU private cluster show that Starburst can reduce cloud costs by up to 54-91% over existing cluster managers, while increasing average JCT by at most 5.8%.

## 中文摘要

为了高效应对作业需求突发，组织采用混合云架构，将其批处理工作负载从私有集群扩展到公有云。这要求把集群调度器改造为支持云的版本，以便在云成本与作业完成时间（JCT）等调度器目标之间进行权衡。然而，我们对生产级 trace 的分析表明，由于集群利用率偏低，现有的支持云的调度器会产生低效的成本-JCT 权衡。我们提出 Starburst，一个最大化集群利用率以理顺成本-JCT 权衡的系统。Starburst 的调度器动态控制作业的等待时间来提升利用率——它为大规模作业分配更长的等待时间以增加其在集群上运行的机会，为小作业分配更短的等待时间以增加其在云上运行的机会。为提供可配置性，Starburst 为系统管理员提供了一套简单的等待预算框架，用于调整其在成本-JCT 曲线上的位置。与传统集群调度器不同，Starburst 作为私有集群与动态云集群之上的更高层资源管理器运行。基于生产级 trace 的模拟以及在 32 块 GPU 的私有集群上的真实实验表明，与现有集群管理器相比，Starburst 可将云成本降低多达 54-91%，同时平均 JCT 最多增加 5.8%。

## 英文关键词

hybrid cloud ; cluster scheduling ; cluster utilization ; job completion time ; cost-JCT tradeoff

## 中文关键词

混合云；集群调度；集群利用率；作业完成时间；成本-JCT 权衡

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
