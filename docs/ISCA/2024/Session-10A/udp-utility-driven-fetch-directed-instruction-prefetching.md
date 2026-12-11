---
title: "UDP: Utility-Driven Fetch Directed Instruction Prefetching"
description: "ISCA 2024 · Session 10A · UDP：效用驱动的取指定向指令预取"
tags:
  - "ISCA2024"
  - "Instruction prefetching"
  - "frontend stalls"
  - "data center"
---

# UDP: Utility-Driven Fetch Directed Instruction Prefetching

**中文标题：** UDP：效用驱动的取指定向指令预取

**所属 Session：** [Session 10A](index.md) · [ISCA 2024](../index.md)

**作者：** Surim Oh, Mingsheng Xu, Tanvir Ahmed Khan, Baris Kasikci, Heiner Litz

**来源：** ISCA 2024，pp. 1188–1201；[DOI](https://doi.org/10.1109/ISCA59077.2024.00089)

## 英文摘要

Datacenter applications exhibit large instruction footprints causing significant instruction cache misses and, as a result, front-end stalls. To address this issue, instruction prefetching mechanisms have been proposed, including state-ofthe-art techniques such as fetch-directed instruction prefetching. However, our study shows that existing implementations still fall far short of an ideal system with a perfect instruction cache. In particular, up to 588.47% of potential IPC speed-up of existing processors hides due to front-end stalls, and these front-end stalls are due to inaccurate and untimely instruction prefetches. We quantify the impact of these individual effects, observing that applications exhibit different characteristics that call for adaptive application-specific optimizations. Based on these insights, we propose two novel mechanisms, UDP and UFTQ, to improve the accuracy of FDIP without negatively affecting timeliness while leveraging prefetches on the wrong path. We evaluate our technique on 10 data center workloads showing a maximal IPC improvement of 16.1% and an average IPC improvement of 3.6%. Our techniques only introduce moderate hardware modifications and a storage cost of 8KB.

## 中文摘要

数据中心应用表现出庞大的指令足迹，造成显著的指令缓存缺失，并因此导致前端停顿。为解决这一问题，人们提出了指令预取机制，包括取指定向指令预取（fetch-directed instruction prefetching）等最先进的技术。然而，我们的研究表明，现有实现仍远未达到具有完美指令缓存的理想系统。具体而言，现有处理器最多有 588.47% 的潜在 IPC 加速被前端停顿所掩盖，而这些前端停顿源于不准确且不及时的指令预取。我们量化了这些各自效应的影响，观察到不同应用表现出不同的特征，因而需要针对具体应用的自适应优化。基于这些洞察，我们提出两种新机制 UDP 和 UFTQ，在利用错误路径上的预取的同时提高 FDIP 的准确率，且不对及时性产生负面影响。我们在 10 个数据中心负载上评估了我们的技术，最大 IPC 提升 16.1%，平均 IPC 提升 3.6%。我们的技术仅引入适度的硬件改动和 8KB 的存储开销。

## 英文关键词

Instruction prefetching; frontend stalls; data center

## 中文关键词

指令预取；前端停顿；数据中心

[返回 Session 10A](index.md) · [ISCA 2024 主页](../index.md)
