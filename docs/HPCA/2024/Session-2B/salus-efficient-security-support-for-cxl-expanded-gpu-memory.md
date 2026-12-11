---
title: "Salus: Efficient Security Support for CXL-Expanded GPU Memory"
description: "HPCA 2024 · Security"
tags:
  - "HPCA2024"
  - "Security"
---

# Salus: Efficient Security Support for CXL-Expanded GPU Memory

**作者：** Rahaf Abdullah, Hyokeun Lee, Huiyang Zhou, Amro Awad（North Carolina State University）

**会议：** HPCA 2024，pp. 233–248；[DOI](https://doi.org/10.1109/HPCA57654.2024.00027)

---

## 中文标题

Salus：面向 CXL 扩展 GPU 内存的高效安全支持

## 英文摘要

GPUs have become indispensable accelerators for many data-intensive applications such as scientific workloads, deep learning models, and graph analytics; these applications share a common demand for increasingly large memory. As the memory capacity connected through traditional memory interfaces is reaching limits, heterogeneous memory systems have gained traction in expanding the memory pool. These systems involve dynamic data movement between different memory locations for efficient utilization, which poses challenges for existing security implementations, whose metadata are tied to the physical location of data. In this work, we propose a new security model specifically designed for systems with dynamic page migration. Our model minimizes the need for security re-calculations due to data movement, optimizes security structures for efficient bandwidth utilization, and reduces the overall traffic caused by security operations. Based on our evaluation, our proposed security support improves the GPU throughput by a geometric mean of 29.94% (up to 190.43%) over the conventional security model, and it reduces the security traffic in the memory subsystem to 47.79% on average (as low as 17.71% overhead).

## 中文摘要

GPU 已成为众多数据密集型应用不可或缺的加速器，例如科学计算工作负载、深度学习模型与图分析；这些应用共同需要越来越大的内存。随着通过传统内存接口连接的内存容量逼近极限，异构内存系统在扩展内存池方面受到青睐。这类系统为高效利用资源，需要在不同内存位置之间动态迁移数据，这给现有安全实现带来挑战——因为它们的安全元数据与数据的物理位置相绑定。本文提出一种专为具备动态页迁移的系统设计的新安全模型。该模型最大限度减少因数据移动而重新进行安全计算的需求，优化安全结构以实现高效带宽利用，并降低安全操作引起的总体流量。根据我们的评估，所提安全支持相比传统安全模型将 GPU 吞吐以几何平均提升 29.94%（最高 190.43%），并将内存子系统中的安全流量平均降至 47.79%（开销最低可达 17.71%）。

## 英文关键词

GPUs; Memory Expansion; Memory Security; CXL

## 中文关键词

GPU；内存扩展；内存安全；CXL

[返回 Session 2B](index.md) · [HPCA 2024 主页](../index.md)
