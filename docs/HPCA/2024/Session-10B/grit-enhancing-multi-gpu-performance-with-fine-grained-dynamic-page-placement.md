---
title: "GRIT: Enhancing Multi-GPU Performance with Fine-Grained Dynamic Page Placement"
description: "HPCA 2024 · GPU"
tags:
  - "HPCA2024"
  - "GPU"
---

# GRIT: Enhancing Multi-GPU Performance with Fine-Grained Dynamic Page Placement

**作者：** Yueqi Wang, Bingyao Li, Jun Yang, Xulong Tang（University of Pittsburgh）；Aamer Jaleel（NVIDIA）

**会议：** HPCA 2024，pp. 1080–1094；[DOI](https://doi.org/10.1109/HPCA57654.2024.00085)

---

## 中文标题

GRIT：以细粒度动态页放置提升多 GPU 性能

## 英文摘要

Multi-GPU systems have become popular to cater to the growing demands for high parallelism and large memory capacity. However, the delivered performance is constrained by the non-uniform memory access (NUMA) overhead arising from data sharing and communication across multiple GPUs. Recent multi-GPUs employ unified virtual memory (UVM) to simplify the programming effort. In UVM-enabled multi-GPUs, three popular page placement schemes are adopted to mitigate the NUMA overheads: i) on-touch page migration, ii) access counter-based migration, and iii) page duplication. However, we observe that the preferred page placement scheme varies across i) different applications, ii) different pages of the same application, and iii) even different execution phases of a single page, making it challenging to find a one-size-fits-all page placement scheme. To this end, we propose GRIT, which dynamically and automatically determines the appropriate page placement schemes at runtime in a fine-grained manner to enhance multi-GPU performance and scalability. Experimental results indicate that GRIT achieves an average of 60%, 49%, and 29% performance improvements over uniformly adopting on-touch migration, access counter-based migration, and page duplication, respectively.

## 中文摘要

多 GPU 系统因应日益增长的高并行度与大内存容量需求而广受欢迎。然而，跨多个 GPU 的数据共享与通信所带来的非一致内存访问（NUMA）开销限制了实际性能。近期的多 GPU 采用统一虚拟内存（UVM）以简化编程工作。在启用 UVM 的多 GPU 中，有三种常用页放置方案用于缓解 NUMA 开销：i）按访问触发（on-touch）的页迁移；ii）基于访问计数器的迁移；iii）页复制。然而我们观察到，首选的页放置方案会因以下情况而异：i）不同应用；ii）同一应用的不同页；iii）甚至同一页的不同执行阶段——这使得找到"放之四海而皆准"的页放置方案颇为困难。为此，我们提出 GRIT，它在运行时以细粒度方式动态、自动地确定合适的页放置方案，以提升多 GPU 的性能与可扩展性。实验结果表明，相比统一采用按访问触发迁移、基于访问计数器迁移与页复制三种方案，GRIT 平均分别取得 60%、49% 与 29% 的性能提升。

## 英文关键词

multi-GPU; NUMA; unified virtual memory; page placement; page migration

## 中文关键词

多 GPU；非一致内存访问；统一虚拟内存；页放置；页迁移

[返回 Session 10B](index.md) · [HPCA 2024 主页](../index.md)
