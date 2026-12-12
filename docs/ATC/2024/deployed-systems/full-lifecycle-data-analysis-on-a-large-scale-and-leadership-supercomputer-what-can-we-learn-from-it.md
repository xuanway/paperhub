---
title: "Full Lifecycle Data Analysis on a Large-scale and Leadership Supercomputer: What Can We Learn from It?"
description: "ATC 2024 · Deployed Systems · 大规模领导级超级计算机上的全生命周期数据分析：我们能从中学习什么？"
tags:
  - "ATC2024"
  - "supercomputer"
  - "high-performance computing"
  - "I/O performance"
---

# Full Lifecycle Data Analysis on a Large-scale and Leadership Supercomputer: What Can We Learn from It?

**中文标题：** 大规模领导级超级计算机上的全生命周期数据分析：我们能从中学习什么？

**所属 Session：** [Deployed Systems](index.md) · [ATC 2024](../index.md)

**作者：** Bin Yang, Hao Wei, Wenhao Zhu, Yuhao Zhang, Weiguo Liu, Wei Xue

**来源：** ATC 2024，pp. 917–934；[官方页面](https://www.usenix.org/conference/atc24/presentation/yang)

## 英文摘要

The system architecture of contemporary supercomputers is growing increasingly intricate with the ongoing evolution of system-wide network and storage technologies, making it challenging for application developers and system administrators to manage and utilize the escalating complexity of supercomputers effectively. Moreover, the limited experience of application developers and system administrators in conducting insightful analyses of diverse High-Performance Computing (HPC) workloads and the resulting array of resource utilization characteristics exacerbate the challenge. To address this issue, we undertake a comprehensive analysis of six years' worth of 40 TB data (comprising I/O performance data and job running information) from Sunway TaihuLight, boasting 41508 nodes and currently ranked as the world's 11th-fastest supercomputer. Our study provides valuable insights into operational management strategies for HPC systems (i.e., job hanging caused by heavy-load benchmark testing, job starvation caused by aggressive scheduling policies) and I/O workload characteristics (i.e., getattr operations spiking caused by massive access to grid files, a large number of files accessed by many applications in a short period), shedding light on both challenges and opportunities for improvements in the HPC environment. This paper delineates our methodology, findings, and the significance of this study. Additionally, we practice within this domain.

## 中文摘要

随着系统级网络与存储技术的持续演进，当代超级计算机的系统架构变得日益复杂，这使得应用开发者和系统管理员难以有效管理和使用复杂度不断攀升的超级计算机。此外，应用开发者和系统管理员在深入分析多样化高性能计算（HPC）负载及其产生的一系列资源利用特征方面经验有限，进一步加剧了这一挑战。为解决该问题，我们对来自神威·太湖之光（拥有 41508 个节点、目前排名世界第 11 位的超级计算机）的六年共 40 TB 数据（包括 I/O 性能数据和作业运行信息）进行了全面分析。我们的研究为 HPC 系统的运维管理策略（即重负载基准测试导致的作业挂起、激进调度策略导致的作业饥饿）以及 I/O 负载特征（即对网格文件的大规模访问导致的 getattr 操作激增、许多应用在短时间内访问大量文件）提供了有价值的洞见，揭示了 HPC 环境中改进的挑战与机遇。本文阐述了我们的方法、发现以及本研究的意义。此外，我们也在此领域开展了实践。

## 英文关键词

supercomputer ; high-performance computing ; I/O performance ; workload characterization ; resource utilization

## 中文关键词

超级计算机；高性能计算；I/O 性能；负载特征分析；资源利用率

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
