---
title: "Training Job Placement in Clusters with Statistical In-Network Aggregation"
description: "ASPLOS 2024 · Session 3C · 带统计型网内聚合的集群中的训练作业放置"
tags:
  - "ASPLOS2024"
  - "In-Network Aggregation"
  - "Distributed Training"
  - "Placement"
---

# Training Job Placement in Clusters with Statistical In-Network Aggregation

**中文标题：** 带统计型网内聚合的集群中的训练作业放置

**所属 Session：** [Session 3C](index.md) · [ASPLOS 2024](../index.md)

**作者：** Bohan Zhao, Wei Xu, Shuo Liu, Yang Tian, Qiaoling Wang, Wenfei Wu

**来源：** ASPLOS 2024 第 1 卷，pp. 420–434；[DOI](https://doi.org/10.1145/3617232.3624863)

## 英文摘要

In-Network Aggregation (INA) offloads the gradient aggregation in distributed training (DT) onto programmable switches, where the switch memory could be allocated to jobs in either synchronous or statistical multiplexing mode. Statistical INA has advantages in switch memory utilization, control-plane simplicity, and management safety, but it faces the problem of cross-layer resource efficiency in job placement. This paper presents a job placement system NetPack for clusters with statistical INA, which aims to maximize the utilization of both computation and network resources. NetPack periodically batches and places jobs into the cluster. When placing a job, NetPack runs a steady state estimation algorithm to acquire the available resources in the cluster, heuristically values each server according to its available resources (GPU and bandwidth), and runs a dynamic programming algorithm to efficiently search for servers with the highest value for the job. Our prototype of NetPack and the experiments demonstrate that NetPack outperforms prior job placement methods by 45% in terms of average job completion time on production traces.

## 中文摘要

网内聚合（In-Network Aggregation, INA）将分布式训练（DT）中的梯度聚合卸载到可编程交换机上，交换机内存可以以同步或统计复用模式分配给作业。统计型 INA 在交换机内存利用率、控制面简洁性与管理安全性方面具有优势，但在作业放置方面面临跨层资源效率问题。本文提出一个面向带统计型 INA 集群的作业放置系统 NetPack，旨在最大化计算与网络资源的利用率。NetPack 周期性地对作业进行批处理并将其放置到集群中。在放置一个作业时，NetPack 运行稳态估计算法以获取集群中的可用资源，根据每台服务器的可用资源（GPU 与带宽）对其进行启发式估值，并运行动态规划算法以高效搜索对该作业价值最高的服务器。我们的 NetPack 原型与实验表明，在生产踪迹上，NetPack 在平均作业完成时间方面比先前的作业放置方法优 45%。

## 英文关键词

In-Network Aggregation ; Distributed Training ; Placement

## 中文关键词

网内聚合；分布式训练；放置

[返回 Session 3C](index.md) · [ASPLOS 2024 主页](../index.md)