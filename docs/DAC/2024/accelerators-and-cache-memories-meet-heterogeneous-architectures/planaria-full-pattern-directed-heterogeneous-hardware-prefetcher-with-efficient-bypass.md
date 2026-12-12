---
title: "Planaria: Full Pattern Directed Heterogeneous Hardware Prefetcher with Efficient Bypass"
description: "DAC 2024 · Accelerators and Cache Memories Meet Heterogeneous Architectures · Planaria：模式引导的跨页组合预取器"
tags:
  - "DAC2024"
  - "system cache prefetcher"
  - "cross-page prefetching"
  - "transfer learning"
---

# Planaria: Full Pattern Directed Heterogeneous Hardware Prefetcher with Efficient Bypass

**中文标题：** Planaria：模式引导的跨页组合预取器

**所属 Session：** [Accelerators and Cache Memories Meet Heterogeneous Architectures](index.md) · [DAC 2024](../index.md)

**作者：** Yuhang Liu, Mingyu Chen

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a207；[DOI](https://doi.org/10.1145/3649329.3656499)

## 英文摘要

Given the memory wall, the performance of the memory system significantly influences the user experience of mobile phones. The system cache (SC), located on the memory side, is shared among all CPUs and GPUs within the mobile phone, serving as the last line of defense before resorting to time-consuming off-chip memory access. Managing SC is a challenge due to its large working set and irregular access patterns. Despite occupying a substantial on-chip area, SC's effectiveness in terms of hit rate is relatively low. It has been observed that neither state-of-the-art cache replacement policies nor increasing cache size significantly improve SC performance. Prefetchers designed for higher-level caches cannot be seamlessly applied to SC due to the absence of the required program counter (PC) on the memory side and the violation of stringent power constraints in mobile phones by aggressive prefetch traffic. In this study, we present Planaria, comprising two sub-prefetchers (SLP and TLP) and a coordinator, aiming to achieve high accuracy and coverage simultaneously. The two sub-prefetchers exploit intra- and inter-page regularities through self and transfer learning, respectively. The coordinator explicitly decouples the learning and issuing phases of the sub-prefetchers. Experimental results demonstrate that Planaria has enhanced overall system performance in terms of instructions per cycle (IPC) by an average of 28.9%, 21.9%, and 15.3% over no prefetcher, BOP, and SPP, respectively. Moreover, Planaria proves to be power-efficient, incurring only a 0.5% increase in power consumption, while BOP and SPP increase power consumption by 13.5% and 9.7%, respectively.

## 中文摘要

在存储墙背景下，存储系统的性能显著影响手机的用户体验。系统缓存（SC）位于内存侧，在手机内被所有 CPU 和 GPU 共享，是在不得不诉诸耗时的片外内存访问之前的最后一道防线。由于工作集庞大且访问模式不规则，管理 SC 是一项挑战。尽管 SC 占据了可观的片上面积，但其在命中率方面的有效性相对较低。我们观察到，无论是当前最先进的缓存替换策略还是增加缓存容量，都无法显著提升 SC 的性能。为更高层级缓存设计的预取器无法直接套用到 SC 上，原因在于内存侧缺少所需的程序计数器（PC），而且激进的预取流量会违反手机中严格的功耗约束。在本研究中，我们提出 Planaria，它由两个子预取器（SLP 和 TLP）以及一个协调器组成，旨在同时实现高准确率和高覆盖率。两个子预取器分别通过自学习和迁移学习来挖掘页内和页间的规律性。协调器显式地将子预取器的学习阶段与发起阶段解耦。实验结果表明，Planaria 在每周期指令数（IPC）方面提升了整体系统性能，相较无预取器、BOP 和 SPP 平均分别提升 28.9%、21.9% 和 15.3%。此外，Planaria 具有良好的功耗效率，仅带来 0.5% 的功耗增加，而 BOP 和 SPP 分别使功耗增加 13.5% 和 9.7%。

## 英文关键词

system cache prefetcher ; cross-page prefetching ; transfer learning ; prefetch coordinator ; mobile memory system

## 中文关键词

系统缓存预取器；跨页预取；迁移学习；预取协调器；移动端存储系统

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
