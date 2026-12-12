---
title: "PAL: A Variability-Aware Policy for Scheduling ML Workloads in GPU Clusters"
description: "SC 2024 · Scheduling · PAL：一种面向 GPU 集群中机器学习负载调度的变异性感知策略"
tags:
  - "SC2024"
  - "Distributed Computing"
  - "Middleware and System Software"
  - "Parallel Programming Methods, Models, Languages and Environments"
---

# PAL: A Variability-Aware Policy for Scheduling ML Workloads in GPU Clusters

**中文标题：** PAL：一种面向 GPU 集群中机器学习负载调度的变异性感知策略

**所属 Session：** [Scheduling](index.md) · [SC 2024](../index.md)

**作者：** Rutwik Jain, Brandon Tran, Keting Chen, Matthew D. Sinclair, Shivaram Venkataraman

**来源：** SC 2024，pp. 373–390；[DOI](https://doi.org/10.1109/SC41406.2024.00032)

## 英文摘要

Large-scale computing systems are increasingly using accelerators such as GPUs to enable peta- and exa-scale levels of compute to meet the needs of Machine Learning (ML) and scientific computing applications. Given the widespread and growing use of ML, including in some scientific applications, optimizing these clusters for ML workloads is particularly important. However, recent work has demonstrated that accelerators in these clusters can suffer from performance variability and this variability can lead to resource under-utilization and load imbalance. In this work we focus on how clusters schedulers, which are used to share accelerator-rich clusters across many concurrent ML jobs, can embrace performance variability to mitigate its effects. Our key insight to address this challenge is to characterize which applications are more likely to suffer from performance variability and take that into account while placing jobs on the cluster. We design a novel cluster scheduler, PAL, which uses performance variability measurements and application-specific profiles to improve job performance and resource utilization. PAL also balances performance variability with locality to ensure jobs are spread across as few nodes as possible. Overall, PAL significantly improves GPU-rich cluster scheduling: across traces for six ML workload applications spanning image, language, and vision models with a variety of variability profiles, PAL improves geomean job completion time by 42%, cluster utilization by 28%, and makespan by 47% over existing state-of-the-art schedulers.

## 中文摘要

大规模计算系统越来越多地使用 GPU 等加速器来提供千万亿次乃至百亿亿次级别的算力，以满足机器学习（ML）和科学计算应用的需求。鉴于 ML 的广泛且不断增长的使用（包括在某些科学应用中），针对 ML 工作负载优化这些集群尤为重要。然而，近期工作表明，这些集群中的加速器会出现性能变异性，这种变异性可能导致资源利用率不足和负载不均衡。在本工作中，我们关注集群调度器（用于在众多并发的 ML 作业之间共享加速器丰富的集群）如何接纳性能变异性以减轻其影响。应对这一挑战的关键洞见是：刻画哪些应用更可能遭受性能变异性的影响，并在集群上放置作业时将其考虑在内。我们设计了一种新颖的集群调度器 PAL，它使用性能变异性测量和应用特定的画像来提升作业性能和资源利用率。PAL 还在性能变异性与局部性之间取得平衡，以确保作业尽量分散在尽可能少的节点上。总体而言，PAL 显著改进了 GPU 资源丰富的集群调度：在六个 ML 工作负载应用（涵盖图像、语言和视觉模型，具有多种变异性画像）的 trace 上，与现有最先进的调度器相比，PAL 将作业完成时间的几何平均值改善 42%、集群利用率改善 28%、整体完工时间改善 47%。

## 英文关键词

GPGPU; Cluster Scheduling; Machine Learning; Performance Variability; Power Management

## 中文关键词

GPGPU；集群调度；机器学习；性能变异性；功耗管理

[返回 Scheduling](index.md) · [SC 2024 主页](../index.md)
