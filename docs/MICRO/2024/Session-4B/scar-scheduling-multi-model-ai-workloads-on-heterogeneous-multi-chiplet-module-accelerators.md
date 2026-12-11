---
title: "SCAR: Scheduling Multi-Model AI Workloads on Heterogeneous Multi-Chiplet Module Accelerators"
description: "MICRO 2024 · Session 4B · SCAR：异构多芯粒模块加速器上的多模型 AI 工作负载调度"
tags:
  - "MICRO2024"
  - "AI Accelerators"
  - "Chiplets"
  - "Scheduling Algorithms"
---

# SCAR: Scheduling Multi-Model AI Workloads on Heterogeneous Multi-Chiplet Module Accelerators

**中文标题：** SCAR：异构多芯粒模块加速器上的多模型 AI 工作负载调度

**所属 Session：** [Session 4B](index.md) · [MICRO 2024](../index.md)

**作者：** Mohanad Odema, Luke Chen, Hyoukjun Kwon, Mohammad Abdullah Al Faruque

**来源：** MICRO 2024，pp. 565–579；[DOI](https://doi.org/10.1109/MICRO61859.2024.00049)

## 英文摘要

Emerging multi-model workloads with heavy models like recent large language models significantly increased the compute and memory demands on hardware. To address such increasing demands, designing a scalable hardware architecture became a key problem. Among recent solutions, the 2.5D silicon interposer multi-chip module (MCM)-based AI accelerator has been actively explored as a promising scalable solution due to their significant benefits in the low engineering cost and composability. However, previous MCM accelerators are based on homogeneous architectures with fixed dataflow, which encounter major challenges from highly heterogeneous multi-model workloads due to their limited workload adaptivity. Therefore, in this work, we explore the opportunity in the heterogeneous dataflow MCM AI accelerators. We identify the scheduling of multi-model workload on heterogeneous dataflow MCM AI accelerator is an important and challenging problem due to its significance and scale, which reaches O(10^56) even for a two-model workload on 6x6 chiplets. We develop a set of heuristics to navigate the huge scheduling space and codify them into a scheduler, SCAR, with advanced techniques such as inter-chiplet pipelining. Our evaluation on ten multi-model workload scenarios for datacenter multitenancy and AR/VR use-cases has shown the efficacy of our approach, achieving on average 27.6% and 29.6% less energy-delay product (EDP) for the respective applications settings compared to homogeneous baselines.

## 中文摘要

包含大语言模型等重负载模型的新兴多模型工作负载，显著抬高了硬件在计算与内存方面的需求。为应对这些增长的需求，设计可扩展的硬件架构成为关键问题。在近期各类方案中，基于 2.5D 硅中介层的多芯片模块（MCM）AI 加速器因在低工程成本与可组合性上的显著优势，被视为有前景的可扩展方案并被积极探索。然而，此前的 MCM 加速器基于固定数据流的同构架构，受限于工作负载自适应性，在面对高度异构的多模型工作负载时面临重大挑战。因此，本文探索异构数据流 MCM AI 加速器中的机会。我们指出，在异构数据流 MCM AI 加速器上调度多模型工作负载是一个重要且极具挑战的问题——其规模巨大，即便对在 6×6 芯粒上运行的双模型工作负载，搜索空间也达到 O(10^56)。我们开发了一组启发式方法以在庞大的调度空间中导航，并将其编码为一个调度器 SCAR，同时采用芯粒间流水线化等先进技术。我们在面向数据中心多租户与 AR/VR 用例的十个多模型工作负载场景上的评估表明了方法的有效性：相比同构基线，在上述两类应用场景下分别取得平均 27.6% 与 29.6% 的能耗—延迟积（EDP）降低。

## 英文关键词

AI accelerators; Multichip modules; Chiplets; Scheduling algorithms; Performance analysis

## 中文关键词

AI 加速器；多芯片模块；芯粒；调度算法；性能分析

[返回 Session 4B](index.md) · [MICRO 2024 主页](../index.md)
