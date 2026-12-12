---
title: "Conspirator: SmartNIC-Aided Control Plane for Distributed ML Workloads"
description: "ATC 2024 · Networks 2 · Conspirator：面向分布式 ML 负载的 SmartNIC 辅助控制平面"
tags:
  - "ATC2024"
  - "SmartNIC"
  - "control plane"
  - "distributed ML"
---

# Conspirator: SmartNIC-Aided Control Plane for Distributed ML Workloads

**中文标题：** Conspirator：面向分布式 ML 负载的 SmartNIC 辅助控制平面

**所属 Session：** [Networks 2](index.md) · [ATC 2024](../index.md)

**作者：** Yunming Xiao, Diman Zad Tootaghaj, Aditya Dhakal, Lianjie Cao, Puneet Sharma, Hewlett Packard Labs, Aleksandar Kuzmanovic

**来源：** ATC 2024，pp. 767–784；[官方页面](https://www.usenix.org/conference/atc24/presentation/xiao)

## 英文摘要

Modern machine learning (ML) workloads heavily depend on distributing tasks across clusters of server CPUs and specialized accelerators, such as GPUs and TPUs, to achieve optimal inefficient utilization of computing resources in distributed ML, leading to suboptimal performance. This inefficiency primarily stems from CPU bottlenecks and suboptimal accelerator scheduling. Although numerous proposals have been put forward to address these issues individually, none have effectively tackled both inefficiencies simultaneously. In this paper, we introduce Conspirator, an innovative control plane design aimed at alleviating both bottlenecks by harnessing the enhanced computing capabilities of SmartNICs. Following the evolving role of SmartNICs, which have transitioned from their initial function of standard networking task offloading to serving as programmable connectors between disaggregated computing resources, Conspirator facilitates efficient data transfer without the involvement of host CPUs and hence circumvents the potential bottlenecks there. Conspirator further integrates a novel scheduling algorithm that takes into consideration of the heterogeneity of accelerators and adapts to changing workload dynamics, enabling the flexibility to mitigate the second bottleneck. Our evaluation demonstrates that Conspirator may provide a 15% end-to-end completion time reduction compared to RDMA-based alternatives while being 17% more cost-effective and 44% more power-efficient. Our proposed scheduler also helps to save 33% GPU hours compared to naive GPU-sharing schedulers by making closeto-optimal decisions while taking much less time than the optimal NP-Hard scheduler.

## 中文摘要

现代机器学习（ML）负载高度依赖将任务分发到由服务器 CPU 与专用加速器（如 GPU 和 TPU）构成的集群上，以获得计算资源的最优利用；然而分布式 ML 中计算资源的低效利用导致了次优性能。这种低效主要源于 CPU 瓶颈与次优的加速器调度。尽管已有大量工作分别针对这些问题提出方案，但没有一个方案能同时有效解决这两种低效。本文提出 Conspirator，一种创新的控制平面设计，旨在利用 SmartNIC 增强的计算能力同时缓解这两个瓶颈。顺应 SmartNIC 的角色从最初的标准网络任务卸载演变为解耦计算资源之间的可编程连接器这一趋势，Conspirator 无需主机 CPU 参与即可完成高效数据传输，从而规避了那里的潜在瓶颈。Conspirator 进一步集成了新颖的调度算法，该算法考虑加速器的异构性并适应不断变化的工作负载动态，从而能够灵活地缓解第二个瓶颈。我们的评估表明，与基于 RDMA 的替代方案相比，Conspirator 可将端到端完成时间降低 15%，同时成本效益高 17%、能效高 44%。与朴素的 GPU 共享调度器相比，我们提出的调度器还可节省 33% 的 GPU 小时数，因为它能在远少于最优 NP-Hard 调度器所需时间的情况下做出接近最优的决策。

## 英文关键词

SmartNIC ; control plane ; distributed ML ; accelerator scheduling ; RDMA

## 中文关键词

SmartNIC；控制平面；分布式机器学习；加速器调度；RDMA

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
