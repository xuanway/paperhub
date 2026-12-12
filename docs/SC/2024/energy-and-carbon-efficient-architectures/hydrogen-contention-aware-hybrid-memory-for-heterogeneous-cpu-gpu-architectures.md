---
title: "Hydrogen: Contention-Aware Hybrid Memory for Heterogeneous CPU-GPU Architectures"
description: "SC 2024 · Energy and Carbon-Efficient Architectures · Hydrogen：面向异构 CPU-GPU 架构的竞争感知混合内存"
tags:
  - "SC2024"
  - "Architecture"
  - "Codesign"
  - "Data Movement and Memory"
---

# Hydrogen: Contention-Aware Hybrid Memory for Heterogeneous CPU-GPU Architectures

**中文标题：** Hydrogen：面向异构 CPU-GPU 架构的竞争感知混合内存

**所属 Session：** [Energy and Carbon-Efficient Architectures](index.md) · [SC 2024](../index.md)

**作者：** Yiwei Li, Mingyu Gao

**来源：** SC 2024，pp. 128–142；[DOI](https://doi.org/10.1109/SC41406.2024.00017)

## 英文摘要

Integrating hybrid memories with heterogeneous processors could leverage heterogeneity in both compute and memory domains for better system efficiency. To ensure performance isolation, we introduce Hydrogen, a novel hardware architecture to optimize the allocation of hybrid memory resources to heterogeneous CPU-GPU systems. Hydrogen supports efficient capacity and bandwidth partitioning between CPUs and GPUs in both memory tiers. With the key observation that CPUs and GPUs exhibit distinct preferences to memory capacity and bandwidth, Hydrogen enables decoupled capacity and bandwidth allocation between CPUs and GPUs with flexible partitioning ratios. It also throttles overly excessive data migration from GPUs with a token-based mechanism. To effectively explore the large, multi-dimensional design space and support dynamically varying application behaviors, Hydrogen uses epoch-based online search for optimized configurations, and incorporates lightweight reconfiguration with reduced data movements. Combining these novel techniques, Hydrogen significantly outperforms existing designs by 1.16× on average, and up to 1.31×.

## 中文摘要

将混合内存与异构处理器相结合，可以同时利用计算域与内存域的异构性，从而获得更好的系统效率。为保证性能隔离，我们提出 Hydrogen，这是一种新颖的硬件架构，用于优化异构 CPU-GPU 系统中混合内存资源的分配。Hydrogen 支持在两个内存层级上于 CPU 与 GPU 之间高效地划分容量与带宽。基于 CPU 与 GPU 对内存容量和带宽具有不同偏好这一关键观察，Hydrogen 能够在 CPU 与 GPU 之间以灵活的分区比例实现容量与带宽的解耦分配。它还通过基于令牌的机制抑制 GPU 产生的过度数据迁移。为了有效探索庞大的多维设计空间并支持动态变化的应用行为，Hydrogen 采用基于 epoch 的在线搜索来寻找优化配置，并结合减少数据移动的轻量级重配置。综合这些新技术，Hydrogen 显著优于现有设计，平均提升 1.16×，最高可达 1.31×。

## 英文关键词

hybrid memory, DRAM cache, heterogeneous CPU-GPU system, fairness

## 中文关键词

混合内存；DRAM 缓存；异构 CPU-GPU 系统；公平性

[返回 Energy and Carbon-Efficient Architectures](index.md) · [SC 2024 主页](../index.md)
