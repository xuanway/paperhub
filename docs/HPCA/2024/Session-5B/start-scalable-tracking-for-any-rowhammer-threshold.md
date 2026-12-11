---
title: "START: Scalable Tracking for any Rowhammer Threshold"
description: "HPCA 2024 · Rowhammer"
tags:
  - "HPCA2024"
  - "Rowhammer"
---

# START: Scalable Tracking for any Rowhammer Threshold

**作者：** Anish Saxena, Moinuddin Qureshi（Georgia Institute of Technology）

**会议：** HPCA 2024，pp. 578–592；[DOI](https://doi.org/10.1109/HPCA57654.2024.00049)

---

## 中文标题

START：可适配任意 RowHammer 阈值的可扩展跟踪机制

## 英文摘要

The Rowhammer vulnerability is worsening, with the Rowhammer Threshold (TRH) reducing from 139K to 4.8K activations over the last decade. As thresholds reduce further, the number of possible aggressor rows increases inversely, making it difficult to reliably track such rows in a storage-efficient manner for typical Rowhammer defenses. To be secure at lower thresholds, academic trackers like Graphene must dedicate prohibitively high storage (hundreds of KBs to MBs) at the chip's design time. Recent in-DRAM trackers from the industry, such as DSAC-TRR, perform approximate tracking and sacrifice guaranteed protection for reduced storage overheads, leaving DRAM vulnerable to Rowhammer attacks. Ideally, we seek a configurable tracker that is secure and precise, incurs negligible dedicated storage and performance overheads, and scales at deployment to track arbitrarily low thresholds.

To that end, we propose START - a Scalable Tracker for Any Rowhammer Threshold. Rather than relying on dedicated SRAM structures, START dynamically repurposes a small fraction of the Last-Level Cache (LLC) to store tracking metadata. START leverages the observation that while the memory contains millions of rows, typical workloads touch only a small subset of rows within a refresh period of 64ms. Thus, allocating tracking entries on demand reduces storage significantly. If the application does not access many rows in memory, START does not reserve any LLC capacity. Otherwise, START dynamically uses 1-way, 2-way, or 8-way of the cache set based on demand. START consumes, on average, 9.4% of the LLC capacity to store metadata, which is 5× lower compared to dedicating a counter in LLC for each row in memory. We also propose START-M, a memory-mapped START for large-memory systems. Our designs require only 4KB SRAM for newly added structures and perform within 1% of idealized tracking even at TRH of less than 100.

## 中文摘要

RowHammer 漏洞正不断恶化：过去十年间，RowHammer 阈值（TRH）从 139K 次激活降至 4.8K 次。随着阈值进一步降低，可能的攻击行数量反比增长，使典型 RowHammer 防御难以在存储高效的前提下可靠跟踪这些行。要在更低阈值下保持安全，Graphene 等学术方案必须在芯片设计时预留高得难以承受的存储（数百 KB 至数 MB）。工业界近期的 DRAM 内跟踪器（如 DSAC-TRR）采用近似跟踪，以牺牲可保证的防护换取更低的存储开销，使 DRAM 仍暴露于 RowHammer 攻击。理想情况下，我们希望有一种可配置的跟踪器：既安全又精确、专用存储与性能开销可忽略，并能在部署时扩展以跟踪任意低的阈值。

为此，我们提出 START——一种可适配任意 RowHammer 阈值的可扩展跟踪器。START 不依赖专用 SRAM 结构，而是动态复用末级缓存（LLC）的一小部分来存放跟踪元数据。START 利用了这样一个观察：尽管内存包含数百万行，典型工作负载在 64ms 的刷新周期内只触及其中很小的一个子集。因此，按需分配跟踪条目可显著降低存储需求。若应用未访问内存中的大量行，START 不预留任何 LLC 容量；否则 START 依据需求动态使用缓存组的 1 路、2 路或 8 路。START 平均消耗 LLC 容量的 9.4% 来存放元数据，相比为内存中每一行在 LLC 中专设一个计数器，低 5×。我们还提出 START-M——面向大内存系统的内存映射版 START。我们的设计仅为新增结构需要 4KB SRAM，即使在 TRH 小于 100 时，性能与理想化跟踪的差距也在 1% 以内。

## 英文关键词

Memory Systems; Rowhammer; Security; Caches

## 中文关键词

内存系统；RowHammer；安全；缓存

[返回 Session 5B](index.md) · [HPCA 2024 主页](../index.md)
