---
title: "ICGMM: CXL-enabled Memory Expansion with Intelligent Caching Using Gaussian Mixture Model"
description: "DAC 2024 · Some Things are Best Left In/Near Memories · ICGMM：利用高斯混合模型实现智能缓存的 CXL 内存扩展"
tags:
  - "DAC2024"
  - "Compute Express Link"
  - "memory expansion"
  - "Gaussian Mixture Model"
---

# ICGMM: CXL-enabled Memory Expansion with Intelligent Caching Using Gaussian Mixture Model

**中文标题：** ICGMM：利用高斯混合模型实现智能缓存的 CXL 内存扩展

**所属 Session：** [Some Things are Best Left In/Near Memories](index.md) · [DAC 2024](../index.md)

**作者：** Hanqiu Chen, Yitu Wang, Vitorio Cargnini, Mohammadreza Soltaniyeh, Dongyang Li, Gongjin Sun, Pradeep Subedi, Andrew Chang, Yiran Chen, Cong Hao

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a106；[DOI](https://doi.org/10.1145/3649329.3656239)

## 英文摘要

Compute Express Link (CXL) emerges as a solution for wide gap between computational speed and data communication rates among host and multiple devices. It fosters a unified and coherent memory space between host and CXL storage devices such as such as Solid-state drive (SSD) for memory expansion, with a corresponding DRAM implemented as the device cache. However, this introduces challenges such as substantial cache miss penalties, sub-optimal caching due to data access granularity mismatch between the DRAM "cache" and SSD "memory", and inefficient hardware cache management. To address these issues, we propose a novel solution, named ICGMM, which optimizes caching and eviction directly on hardware, employing a Gaussian Mixture Model (GMM)-based approach. We prototype our solution on an FPGA board, which demonstrates a noteworthy improvement compared to the classic Least Recently Used (LRU) cache strategy. We observe a decrease in the cache miss rate ranging from 0.32% to 6.14%, leading to a substantial 16.23% to 39.14% reduction in the average SSD access latency. Furthermore, when compared to the state-of-the-art Long Short-Term Memory (LSTM)-based cache policies, our GMM algorithm on FPGA showcases an impressive latency reduction of over 10,000 times. Remarkably, this is achieved while demanding much fewer hardware resources.

## 中文摘要

计算表达链接（Compute Express Link，CXL）是弥合主机与多个设备之间计算速度与数据通信速率巨大差距的一种解决方案。它促成了主机与诸如固态硬盘（solid-state drive，SSD）之类的 CXL 存储设备之间统一且一致的内存空间，以实现内存扩展，并以相应的 DRAM 作为设备缓存。然而，这带来了诸如高昂的缓存缺失代价、由于 DRAM“缓存”与 SSD“内存”之间数据访问粒度不匹配而导致的次优缓存，以及低效的硬件缓存管理等挑战。为解决这些问题，我们提出了一种名为 ICGMM 的新方案，它直接在硬件层面优化缓存与替换策略，采用基于高斯混合模型（Gaussian Mixture Model，GMM）的方法。我们在 FPGA 板上对该方案进行了原型实现，与经典的最近最少使用（Least Recently Used，LRU）缓存策略相比表现出显著改进。我们观察到缓存缺失率下降 0.32% 至 6.14%，从而使平均 SSD 访问延迟大幅降低 16.23% 至 39.14%。此外，与最先进的基于长短期记忆（Long Short-Term Memory，LSTM）的缓存策略相比，我们基于 FPGA 的 GMM 算法实现了超过 10,000 倍的延迟降低。值得注意的是，这一成果所需硬件资源要少得多。

## 英文关键词

Compute Express Link ; memory expansion ; Gaussian Mixture Model ; cache replacement policy ; cache miss rate

## 中文关键词

计算表达链接（CXL）；内存扩展；高斯混合模型；缓存替换策略；缓存缺失率

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
