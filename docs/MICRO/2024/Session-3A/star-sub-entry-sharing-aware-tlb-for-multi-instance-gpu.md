---
title: "STAR: Sub-Entry Sharing-Aware TLB for Multi-Instance GPU"
description: "MICRO 2024 · Session 3A · STAR：面向多实例 GPU 的子条目共享感知 TLB"
tags:
  - "MICRO2024"
  - "Multi-Instance GPU"
  - "TLB"
  - "Address Translation"
---

# STAR: Sub-Entry Sharing-Aware TLB for Multi-Instance GPU

**中文标题：** STAR：面向多实例 GPU 的子条目共享感知 TLB

**所属 Session：** [Session 3A](index.md) · [MICRO 2024](../index.md)

**作者：** Bingyao Li, Yueqi Wang, Tianyu Wang, Lieven Eeckhout, Jun Yang, Aamer Jaleel, Xulong Tang

**来源：** MICRO 2024，pp. 309–323；[DOI](https://doi.org/10.1109/MICRO61859.2024.00031)

## 英文摘要

NVIDIA's Multi-Instance GPU (MIG) technology enables partitioning GPU computing power and memory into separate hardware instances, providing complete isolation including compute resources, caches, and memory. However, prior work identifies that MIG does not partition the last-level TLB (i.e., L3 TLB), which remains shared among all instances. To enhance TLB reach, NVIDIA GPUs reorganized the TLB structure with 16 sub-entries in each L3 TLB entry that have a one-to-one mapping to the address translations for 16 pages of size 64 KB located within the same 1 MB aligned range. Our comprehensive investigation of address translation efficiency in MIG identifies two main issues caused by L3 TLB sharing interference: (i) it results in performance degradation for co-running applications, and (ii) TLB sub-entries are not fully utilized before eviction. Based on this observation, we propose STAR to improve the utilization of TLB sub-entries through dynamic sharing of TLB entries across multiple base addresses. STAR evaluates TLB entries based on their sub-entry utilization to optimize address translation storage, dynamically adjusting between a shared and non-shared state to cater to current demand. We show that STAR improves overall performance by an average of 28.7% across various multi-tenant workloads.

## 中文摘要

NVIDIA 的多实例 GPU（MIG）技术可将 GPU 算力与内存划分成彼此独立的硬件实例，从而提供包括计算资源、缓存与内存在内的完整隔离。然而，已有工作指出 MIG 并未对末级 TLB（即 L3 TLB）进行划分，它仍在所有实例之间共享。为扩大 TLB 覆盖范围，NVIDIA GPU 重构了 TLB 结构：每个 L3 TLB 条目内含 16 个子条目，它们与同一 1 MB 对齐区间内 16 个 64 KB 页的地址转换一一对应。我们对 MIG 中地址转换效率的全面研究识别出因 L3 TLB 共享干扰导致的两个主要问题：（i）使共同运行的应用程序性能下降；（ii）TLB 子条目在驱逐前未被充分利用。基于这一观察，我们提出 STAR，通过跨多个基地址动态共享 TLB 条目来提升 TLB 子条目利用率。STAR 依据子条目利用率评估 TLB 条目，以优化地址转换存储，并在共享与非共享状态之间动态调整以适应当前需求。我们表明，STAR 在多种多租户工作负载上平均将整体性能提升 28.7%。

## 英文关键词

multi-instance GPU; sub-entry TLB

## 中文关键词

多实例 GPU；子条目 TLB

[返回 Session 3A](index.md) · [MICRO 2024 主页](../index.md)
