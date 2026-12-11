---
title: "Genie Cache: Non-blocking Miss Handling and Replacement in Page-Table-based DRAM Cache"
description: "MICRO 2024 · Session 7A · Genie Cache：页表式 DRAM 缓存中的非阻塞缺失处理与替换"
tags:
  - "MICRO2024"
  - "DRAM Cache"
  - "Non-Blocking Miss Handling"
  - "Memory Hierarchy"
---

# Genie Cache: Non-blocking Miss Handling and Replacement in Page-Table-based DRAM Cache

**中文标题：** Genie Cache：页表式 DRAM 缓存中的非阻塞缺失处理与替换

**所属 Session：** [Session 7A](index.md) · [MICRO 2024](../index.md)

**作者：** Youngin Kim, William J. Song

**来源：** MICRO 2024，pp. 983–996；[DOI](https://doi.org/10.1109/MICRO61859.2024.00076)

## 英文摘要

This paper presents Genie Cache that enables non-blocking miss handling and replacement in a page-table-based DRAM cache (DC). Various DC designs have been proposed to meet the growing bandwidth demand of emerging memory-bound applications. The related literature can be categorized into hardware-based (HW-based) and page-table-based (PT-based) schemes based on their tag storage methods. HW-based designs store DC metadata (e.g., tags) in on-package DRAM for scalability but use extra bandwidth and energy for metadata access. PT-based schemes store DC tags in page table entries (PTEs), enabling virtual-to-cache address translations using the existing memory management units (MMUs) without the DC bandwidth overhead. However, their miss-handling and eviction mechanisms relying on operating systems (OS) incur non-trivial latency overhead. To minimize the OS intervention, Genie Cache implements non-blocking miss handling and replacement using a hardware unit called DRAM cache management unit (DCMU) and a novel pre-writeback mechanism. In Genie Cache, DC misses detected by MMUs are forwarded to the DCMU, which handles the misses by allocating page frames and updating PTEs without calling OS routines. When the PT-based DRAM cache runs low on free pages, an eviction routine is called to flush TLBs and evict a batch of cached pages to avoid frequent TLB shootdowns. Since writing back many dirty pages in a blocking manner causes substantial application stall cycles, Genie Cache proactively writes dirty pages back to off-package memory, allowing the eviction routine to simply evict cleaned pages. Experimental results show that Genie Cache achieves 51.3% speedup over the state-of-the-art PT-based design via non-blocking miss handling and replacement.

## 中文摘要

本文提出 Genie Cache，在页表式 DRAM 缓存（DC）中实现非阻塞的缺失处理与替换。为满足新兴访存密集型应用不断增长的带宽需求，已有多种 DC 设计被提出。相关文献按标签存储方式可分为基于硬件（HW-based）与基于页表（PT-based）两类方案。基于硬件的设计将 DC 元数据（例如标签）存放在封装内 DRAM 中以获得可扩展性，但需为元数据访问消耗额外带宽与能量。基于页表的方案将 DC 标签存放在页表项（PTE）中，从而可借助既有内存管理单元（MMU）完成虚拟地址到缓存地址的转换，且无 DC 带宽开销；然而，其依赖操作系统（OS）的缺失处理与驱逐机制带来不可忽视的时延开销。为尽量减少 OS 干预，Genie Cache 通过一个称为 DRAM 缓存管理单元（DCMU）的硬件单元与一种新颖的预回写机制，实现非阻塞的缺失处理与替换。在 Genie Cache 中，由 MMU 检测到的 DC 缺失被转发至 DCMU，后者通过分配页帧并更新 PTE 来处理缺失，而无需调用 OS 例程。当页表式 DRAM 缓存的空闲页不足时，会调用驱逐例程以冲刷 TLB 并批量驱逐缓存页，从而避免频繁的 TLB 击落（shootdown）。由于以阻塞方式回写大量脏页会造成可观的应用停顿周期，Genie Cache 主动将脏页回写至封装外内存，使驱逐例程只需简单驱逐已清洁的页。实验结果表明，借助非阻塞的缺失处理与替换，Genie Cache 相比最先进的页表式设计取得 51.3% 的加速。

## 英文关键词

DRAM cache; page-table-based cache; non-blocking miss handling; eviction; TLB shootdown

## 中文关键词

DRAM 缓存；页表式缓存；非阻塞缺失处理；驱逐；TLB 击落

[返回 Session 7A](index.md) · [MICRO 2024 主页](../index.md)
