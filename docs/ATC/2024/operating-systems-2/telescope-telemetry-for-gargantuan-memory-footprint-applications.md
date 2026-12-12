---
title: "Telescope: Telemetry for Gargantuan Memory Footprint Applications"
description: "ATC 2024 · Operating Systems 2 · Telescope：面向超大规模内存占用应用的遥测技术"
tags:
  - "ATC2024"
  - "telemetry"
  - "tiered memory"
  - "hot and cold data detection"
---

# Telescope: Telemetry for Gargantuan Memory Footprint Applications

**中文标题：** Telescope：面向超大规模内存占用应用的遥测技术

**所属 Session：** [Operating Systems 2](index.md) · [ATC 2024](../index.md)

**作者：** Alan Nair, Sandeep Kumar, Aravinda Prasad, Ying Huang, Andy Rudoff, Sreenivas Subramoney

**来源：** ATC 2024，pp. 409–424；[官方页面](https://www.usenix.org/conference/atc24/presentation/nair)

## 英文摘要

Data-hungry applications that require terabytes of memory have become widespread in recent years. To meet the memory needs of these applications, data centers are embracing tiered memory architectures with near and far memory tiers. Precise, efficient, and timely identification of hot and cold data and their placement in appropriate tiers is critical for performance in such systems. Unfortunately, the existing state-of-the-art telemetry techniques for hot and cold data detection are ineffective at terabyte scale. We propose Telescope, a novel technique that profiles different levels of the application's page table tree for fast and efficient identification of hot and cold data. Telescope is based on the observation that for a memory- and TLB-intensive workload, higher levels of a page table tree are also frequently accessed during a hardware page table walk. Hence, the hotness of the higher levels of the page table tree essentially captures the hotness of its subtrees or address space sub-regions at a coarser granularity. We exploit this insight to quickly converge on even a few megabytes of hot data and efficiently identify several gigabytes of cold data in terabyte-scale applications. Importantly, such a technique can seamlessly scale to petabyte-scale applications. Telescope's telemetry achieves 90%+ precision and recall at just 0.9% single CPU utilization for microbenchmarks with 5 TB memory footprint. Memory tiering based on Telescope results in 5.6% to 34% throughput improvement for real-world benchmarks with 1–2 TB memory footprint compared to other state-of-the-art telemetry techniques.

## 中文摘要

近年来，需要数 TB 内存的数据密集型应用已十分普遍。为满足这些应用的内存需求，数据中心正转向具有近内存层与远内存层的分层内存架构。在此类系统中，精确、高效且及时地识别冷热数据并将其放置到合适的层级，对性能至关重要。遗憾的是，现有最先进的冷热数据检测遥测技术在 TB 级规模上效果不佳。我们提出 Telescope，一种新颖的技术，它通过剖析应用页表树的不同层级来快速高效地识别冷热数据。Telescope 基于这样一个观察：对于内存与 TLB 密集型的工作负载，页表树的较高层级在硬件页表遍历过程中也会被频繁访问。因此，页表树较高层级的热度在较粗粒度上本质上反映了其子树或地址空间子区域的热度。我们利用这一洞察，快速收敛到甚至只有几 MB 的热数据，并在 TB 级应用中高效识别出数 GB 的冷数据。重要的是，该技术可以无缝扩展到 PB 级应用。对于内存占用为 5 TB 的微基准测试，Telescope 的遥测在仅 0.9% 的单 CPU 利用率下即达到 90% 以上的精确率与召回率。对于内存占用 1–2 TB 的真实基准测试，基于 Telescope 的内存分层相比其他最先进的遥测技术带来 5.6% 到 34% 的吞吐量提升。

## 英文关键词

telemetry ; tiered memory ; hot and cold data detection ; page table tree ; memory tiering

## 中文关键词

遥测；分层内存；冷热数据检测；页表树；内存分层

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
