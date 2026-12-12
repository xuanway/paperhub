---
title: "Limoncello: Prefetchers for Scale"
description: "ASPLOS 2024 · Session 8A · Limoncello：面向规模化系统的预取器"
tags:
  - "ASPLOS2024"
  - "data prefetching"
  - "hardware prefetcher"
  - "memory bandwidth"
---

# Limoncello: Prefetchers for Scale

**中文标题：** Limoncello：面向规模化系统的预取器

**所属 Session：** [Session 8A](index.md) · [ASPLOS 2024](../index.md)

**作者：** Akanksha Jain, Hannah Lin, Carlos Villavieja, Baris Kasikci, Chris Kennelly, Milad Hashemi, Parthasarathy Ranganathan

**来源：** ASPLOS 2024 第 3 卷，pp. 577–590；[DOI](https://doi.org/10.1145/3620666.3651373)

## 英文摘要

This paper presents Limoncello, a novel software system that dynamically configures data prefetchers for high-utilization systems. We demonstrate that in resource-constrained environments, such as large data centers, traditional methods of hardware prefetching can increase memory latency and decrease available memory bandwidth. To address this issue, Limoncello disables hardware prefetchers when memory bandwidth utilization is high, and it leverages targeted software prefetching to reduce cache misses when hardware prefetchers are disabled. Limoncello is software-centric and does not require any modifications to hardware. Our evaluation of the deployment on Google’s fleet reveals that Limoncello unlocks significant performance gains for high-utilization systems: It improves application throughput by 10%, due to a 15% reduction in memory latency, while maintaining minimal change in cache miss rate for targeted library functions.

## 中文摘要

本文提出 Limoncello，一种面向高利用率系统动态配置数据预取器的新型软件系统。我们证明，在资源受限的环境（如大型数据中心）中，传统的硬件预取方法可能增加内存延迟并降低可用内存带宽。为解决这一问题，Limoncello 在内存带宽利用率高时禁用硬件预取器，并在硬件预取器被禁用时利用有针对性的软件预取来减少缓存缺失。Limoncello 以软件为中心，无需对硬件做任何修改。我们在 Google 集群上的部署评估表明，Limoncello 为高利用率系统释放了显著的性能收益：由于内存延迟降低 15%，它将应用吞吐量提升 10%，同时目标库函数的缓存缺失率变化极小。

## 英文关键词

data prefetching ; hardware prefetcher ; memory bandwidth ; software prefetching ; data centers

## 中文关键词

数据预取；硬件预取器；内存带宽；软件预取；数据中心

[返回 Session 8A](index.md) · [ASPLOS 2024 主页](../index.md)