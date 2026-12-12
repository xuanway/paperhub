---
title: "Reshaping High-Energy Physics Applications for Near-Interactive Execution Using TaskVine"
description: "SC 2024 · HPC for Physics and Material Science · 利用 TaskVine 重塑高能物理应用以实现近交互式执行"
tags:
  - "SC2024"
  - "Accelerators"
  - "Applications and Application Frameworks"
  - "Modeling and Simulation"
---

# Reshaping High-Energy Physics Applications for Near-Interactive Execution Using TaskVine

**中文标题：** 利用 TaskVine 重塑高能物理应用以实现近交互式执行

**所属 Session：** [HPC for Physics and Material Science](index.md) · [SC 2024](../index.md)

**作者：** Barry Sly-Delgado, Ben Tovar, Jin Zhou, Douglas Thain

**来源：** SC 2024，pp. 975–987；[DOI](https://doi.org/10.1109/SC41406.2024.00068)

## 英文摘要

High energy physics experiments produce petabytes of data annually that must be reduced to gain insight into the laws of nature. Early-stage reduction executes long-running, high-throughput workflows across thousands of nodes spanning multiple facilities to produce shared datasets. Later stages are typically written by individuals or small groups and must be refined and re-run many times for correctness. Reducing iteration times of later stages is key to accelerating discovery. We demonstrate our experience reshaping late-stage analysis applications on thousands of nodes. It is not enough merely to increase scale: it is necessary to make changes throughout the stack, including storage systems, data management, task scheduling, and application design. We demonstrate these changes when applied to two analysis applications built on open source data analysis frameworks (Coffea, Dask, TaskVine). We evaluate the performance of the applications on opportunistic campus clusters, showing effective scaling up to 7200 cores, thus producing significant speedup.

## 中文摘要

高能物理实验每年产生 PB 级数据，必须对其进行约简才能洞悉自然规律。早期阶段的约简在跨越多个设施的数千个节点上执行长时运行的高吞吐工作流，以生成共享数据集。后期阶段通常由个人或小组编写，并且必须为正确性而反复改进和重跑。缩短后期阶段的迭代时间是加速科学发现的关键。我们展示了在数千个节点上重塑后期分析应用的经验。仅仅提高规模是不够的：必须在整个技术栈中做出改变，包括存储系统、数据管理、任务调度和应用设计。我们展示了将这些改变应用于两个基于开源数据分析框架（Coffea、Dask、TaskVine）构建的分析应用。我们在机会式校园集群上评估了这些应用的性能，显示出可有效扩展到 7200 个核，从而带来显著加速。

## 英文关键词

Parallel Programming, Data Transfer, Physics Computing, Scientific Computing

## 中文关键词

并行编程；数据传输；物理计算；科学计算

[返回 HPC for Physics and Material Science](index.md) · [SC 2024 主页](../index.md)
