---
title: "The Case For Data Centre Hyperloops"
description: "ISCA 2024 · Session 3A · 支持数据中心超级高铁的理由"
tags:
  - "ISCA2024"
  - "Datacenter Network"
  - "Optical Interconnect"
  - "Topology"
---

# The Case For Data Centre Hyperloops

**中文标题：** 支持数据中心超级高铁的理由

**所属 Session：** [Session 3A](index.md) · [ISCA 2024](../index.md)

**作者：** Guillem Lopez-Paradis, Isaac M. Hair, Sid Kannan, Roman Rabbat, Parker Murray, Alex Lopes, Rory Zahedi, Winston Zuo, Jonathan Balkind

**来源：** ISCA 2024，pp. 230–244；[DOI](https://doi.org/10.1109/ISCA59077.2024.00026)

## 英文摘要

Data movement is a hot-button topic today, with workloads like machine learning (ML) training, graph processing, and data analytics consuming datasets as large as 30PB. Such a dataset would take almost a week to transfer at 400gbps while consuming megajoules of energy just to operate the two endpoints' optical transceivers. All of this time and energy is seen as an unavoidable overhead on top of directly accessing the disks that store the data. In this paper, we re-evaluate the fundamental assumption of networked data copying and instead propose the adoption of embodied data movement. Our insight is that solid state disks (SSDs) have been rapidly growing in an under-exploited way: their data density, both in TB per unit volume and unit mass. With data centres reaching kilometres in length, we propose a new architecture featuring data centre hyperloops2 (DHLs) where large datasets, stored on commodity SSDs, are moved via magnetic levitation in low-pressure tubes. By eliminating much of the potential friction inherent to embodied data movement, DHLs offer more efficient data movement, with SSDs potentially travelling at hundreds of metres per second. Consequently, a contemporary dataset can be moved through a DHL in seconds and then accessed with local latency and bandwidth well into the terabytes per second. DHLs have the potential to massively reduce the network bandwidth and energy consumption associated with moving large datasets, but raise a variety of questions regarding the viability of their realisation and deployment. Through flexibility and creative engineering, we argue that many potential issues can be resolved. Further, we present models of DHLs and their application to workloads with growing data movement demands, such as training machine learning algorithms, large-scale physics experiments, and data centre backups. For a fixed data movement task, we obtain energy reductions of 1.6× to 376.1× and time speedups from 114.8× to 646.4× versus 400gbps optical networking. When modelling DHL in simulation, we obtain time speedups of between 5.7× and 118× (iso-power) and communication power reductions of between 6.4× and 135× (iso-time) to train an iteration of a representative DLRM workload. We provide a cost analysis, showing that DHLs are financially practical. With the scale of the improvements realisable through DHLs, we consider this paper a call to action for our community to grapple with the remaining architectural challenges.

## 中文摘要

数据移动是当今的热点议题：机器学习（ML）训练、图处理与数据分析等工作负载所消费的数据集规模可高达 30PB。以 400Gbps 的速率传输如此规模的数据集需要将近一周，而仅驱动两端的光收发器就要消耗兆焦耳量级的能量。所有这些时间与能量，都被视为在直接访问存储这些数据的磁盘之外不可避免的额外开销。本文重新审视「通过网络复制数据」这一基本假设，转而提出采用「实体化数据移动」（embodied data movement）。我们的洞见是：固态硬盘（SSD）一直在以一种尚未被充分利用的方式快速演进，即其数据密度——无论以每单位体积还是每单位质量的 TB 数衡量。随着数据中心的长度达到公里级，我们提出一种以数据中心超级高铁（data centre hyperloops, DHL）为特征的新架构：存储在商用 SSD 上的大型数据集通过低压管道中的磁悬浮方式被运送。通过消除实体化数据移动所固有的诸多潜在摩擦，DHL 提供更高效的数据移动，SSD 的移动速度有望达到每秒数百米。因此，当代规模的数据集可在数秒内通过 DHL 完成运送，随后以本地时延与高达每秒数 TB 的带宽被访问。DHL 有很大潜力大幅降低搬运大型数据集所涉及的网络带宽与能耗，但也对其实现与部署的可行性提出了各种疑问。我们认为，借助灵活性与创造性的工程设计，许多潜在问题都可以得到解决。此外，我们给出 DHL 的模型，并将其应用于数据移动需求不断增长的工作负载，例如机器学习算法训练、大规模物理实验与数据中心备份。对于固定的数据移动任务，与 400Gbps 光网络相比，我们获得 1.6× 至 376.1× 的能耗降低与 114.8× 至 646.4× 的时间加速。在仿真中对 DHL 建模时，为训练一轮具有代表性的 DLRM 工作负载，我们获得 5.7× 至 118× 的时间加速（等功耗，iso-power）以及 6.4× 至 135× 的通信功耗降低（等时间，iso-time）。我们给出成本分析，表明 DHL 在经济上是切实可行的。鉴于通过 DHL 可实现的改进规模之大，我们认为本文是对本领域的一次行动号召，呼吁我们社区共同应对剩余的架构挑战。

## 英文关键词

（原文未给出关键词）

## 中文关键词

数据移动；固态硬盘；数据中心网络；能耗；磁悬浮

[返回 Session 3A](index.md) · [ISCA 2024 主页](../index.md)
