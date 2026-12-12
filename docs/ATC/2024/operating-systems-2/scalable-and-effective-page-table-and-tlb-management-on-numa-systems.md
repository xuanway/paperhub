---
title: "Scalable and Effective Page-table and TLB management on NUMA Systems"
description: "ATC 2024 · Operating Systems 2 · NUMA 系统上可扩展且高效的页表与 TLB 管理"
tags:
  - "ATC2024"
  - "page-table management"
  - "TLB shootdown"
  - "NUMA"
---

# Scalable and Effective Page-table and TLB management on NUMA Systems

**中文标题：** NUMA 系统上可扩展且高效的页表与 TLB 管理

**所属 Session：** [Operating Systems 2](index.md) · [ATC 2024](../index.md)

**作者：** Bin Gao, Qingxuan Kang, Hao-Wei Tee, Kyle Timothy Ng Chu, Horizon Quantum Computing, Alireza Sanaee, Djordje Jevdjic

**来源：** ATC 2024，pp. 445–462；[官方页面](https://www.usenix.org/conference/atc24/presentation/gao-bin-scalable)

## 英文摘要

Memory management operations that modify page-tables, typically performed during memory allocation/deallocation, are infamous for their poor performance in highly threaded applications, largely due to process-wide TLB shootdowns that the OS must issue due to the lack of hardware support for TLB coherence. We study these operations in NUMA settings, where we observe up to 40x overhead for basic operations such as munmap or mprotect. The overhead further increases if pagetable replication is used, where complete coherent copies of the page-tables are maintained across all NUMA nodes. While eager system-wide replication is extremely effective at localizing page-table reads during address translation, we find that it creates additional penalties upon any page-table changes due to the need to maintain all replicas coherent. In this paper, we propose a novel page-table management mechanism, called Hydra, to enable transparent, on-demand, and partial page-table replication across NUMA nodes in order to perform address translation locally, while avoiding the overheads and scalability issues of system-wide full page-table replication. We then show that Hydra's precise knowledge of page-table sharers can be leveraged to significantly reduce the number of TLB shootdowns issued upon any memory-management operation. As a result, Hydra not only avoids replication-related slowdowns, but also provides significant speedup over the baseline on memory allocation/deallocation and access control operations. We implement Hydra in Linux on x86_64, evaluate it on 4and 8-socket systems, and show that Hydra achieves the full benefits of eager page-table replication on a wide range of applications, while also achieving a 12% and 36% runtime improvement on Webserver and Memcached respectively due to a significant reduction in TLB shootdowns.

## 中文摘要

修改页表的内存管理操作通常发生在内存分配/释放期间，由于 OS 因缺乏 TLB 一致性的硬件支持而必须发出进程范围的 TLB shootdown，这些操作在高并发多线程应用中性能极差。我们在 NUMA 环境下研究这些操作，观察到诸如 munmap 或 mprotect 等基本操作的开销最高达 40 倍。若使用页表复制（即在所有 NUMA 节点上维护完全一致的页表副本），开销会进一步增加。虽然急切的全系统复制在把地址转换期间的页表读取本地化方面极为有效，但我们发现，由于需要维护所有副本的一致性，它会在任何页表变更时带来额外代价。本文提出一种新颖的页表管理机制 Hydra，实现跨 NUMA 节点的透明、按需、部分页表复制，从而在本地完成地址转换，同时避免全系统完整页表复制的开销与可扩展性问题。随后我们展示，Hydra 对页表共享者的精确了解可用于显著减少任何内存管理操作所发出的 TLB shootdown 次数。因此，Hydra 不仅避免了复制导致的性能下降，还在内存分配/释放与访问控制操作上相比基线带来显著加速。我们在 x86_64 的 Linux 中实现 Hydra，并在 4 路与 8 路插槽系统上评估，结果表明 Hydra 在广泛的应用上获得了急切页表复制的全部收益，同时由于 TLB shootdown 的大幅减少，在 Webserver 与 Memcached 上分别取得 12% 与 36% 的运行时间改进。

## 英文关键词

page-table management ; TLB shootdown ; NUMA ; page-table replication ; memory management

## 中文关键词

页表管理；TLB shootdown；NUMA；页表复制；内存管理

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
