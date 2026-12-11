---
title: "UM-PIM: DRAM-based PIM with Uniform & Shared Memory Space"
description: "ISCA 2024 · Session 6A · UM-PIM：具有统一共享内存空间的基于 DRAM 的存内计算"
tags:
  - "ISCA2024"
  - "Processing in Memory (PIM)"
  - "DRAM"
  - "Address Mapping"
---

# UM-PIM: DRAM-based PIM with Uniform & Shared Memory Space

**中文标题：** UM-PIM：具有统一共享内存空间的基于 DRAM 的存内计算

**所属 Session：** [Session 6A](index.md) · [ISCA 2024](../index.md)

**作者：** Yilong Zhao, Mingyu Gao, Fangxin Liu, Yiwei Hu, Zongwu Wang, Han Lin, Ji Li, He Xian, Hanlin Dong, Tao Yang, Naifeng Jing, Xiaoyao Liang, Li Jiang

**来源：** ISCA 2024，pp. 644–659；[DOI](https://doi.org/10.1109/ISCA59077.2024.00053)

## 英文摘要

DRAM-based Processing in Memory (PIM) addresses the "memory wall" problem by incorporating computing units (PIM units) into main memory devices for faster and wider local data access. However, critical challenges prevent PIM units from being compatible with existing CPU hosts. Memory interleaving and virtual memory limit the size of contiguous data visible to PIM units that constrains the granularity of PIM tasks. Fine-grained PIM tasks result in significant CPU-PIM offloading overhead, offsetting the speed-up of PIM. Existing PIM systems adopt drastic measures to ensure PIM task offloading efficiency, including isolating PIM memory space and turning off global memory interleaving. These interventions, however, decrease the CPU's memory bandwidth and introduce extra data transfer, leading to an additional "system memory wall". This new "wall" must be eliminated before fully embracing the PIM technology. In this work, we propose UM-PIM, a PIM system with interleaved CPU pages and non-interleaved PIM pages coexisting in a Uniform and Shared Memory space. UM-PIM enables zero-copy during PIM task offloading and maintains the CPU's memory bandwidth while ensuring PIM offloading efficiency. Firstly, we propose a dual-track memory management mechanism consisting of independent page allocation and address translation for the two kinds of pages, respectively. Second, we design UM-PIM interface hardware on the DIMM (with PIMs) side to provide a dynamic address mapping for accelerating the data re-layout. Finally, we provide APIs to reduce PIM-to-PIM communication overhead by optimizing the CPU's access to PIM pages in different communication modes. We compare UM-PIM with a CPU system and the current PIM systems. Results show negligible performance degradation for CPU workloads (<0.1%) on UM-PIM, contrasting with the 25.8% degradation on the current PIM system with memory interleaving switched off. For PIM workloads partitioned to CPU and PIM units, UM-PIM can reduce the CPU time by 4.93×, resulting in an end-to-end 1.96× speed-up on average.

## 中文摘要

基于 DRAM 的存内计算（Processing in Memory, PIM）通过将计算单元（PIM 单元）集成到主存器件中，以实现更快、更宽的本地数据访问，从而应对“存储墙”（memory wall）问题。然而，一些关键挑战阻碍了 PIM 单元与现有 CPU 主机之间的兼容。内存交织（memory interleaving）与虚拟内存（virtual memory）限制了 PIM 单元可见的连续数据的大小，从而约束了 PIM 任务的粒度。细粒度的 PIM 任务会带来显著的 CPU-PIM 卸载（offloading）开销，抵消了 PIM 带来的加速效果。现有 PIM 系统为确保 PIM 任务的卸载效率而采取了激烈的措施，包括隔离 PIM 内存空间以及关闭全局内存交织。然而，这些干预措施降低了 CPU 的内存带宽并引入了额外的数据传输，从而带来额外的“系统存储墙”（system memory wall）。在全面拥抱 PIM 技术之前，必须消除这道新的“墙”。在本工作中，我们提出 UM-PIM，这是一个让交织的 CPU 页与非交织的 PIM 页共存于统一且共享的内存空间（Uniform and Shared Memory space）中的 PIM 系统。UM-PIM 在 PIM 任务卸载过程中实现了零拷贝（zero-copy），并在保证 PIM 卸载效率的同时维持了 CPU 的内存带宽。首先，我们提出一种双轨（dual-track）内存管理机制，分别对这两类页进行独立的页分配（page allocation）与地址转换（address translation）。其次，我们在（带有 PIM 的）DIMM 侧设计了 UM-PIM 接口硬件，以提供动态地址映射（dynamic address mapping）来加速数据重布局（data re-layout）。最后，我们提供 API，通过优化 CPU 在不同通信模式下对 PIM 页的访问，来降低 PIM 与 PIM 之间的通信开销。我们将 UM-PIM 与一个 CPU 系统以及当前的 PIM 系统进行了比较。结果表明，CPU 工作负载在 UM-PIM 上的性能下降可忽略不计（<0.1%），与之形成对比的是，在关闭内存交织的现有 PIM 系统上性能下降了 25.8%。对于划分到 CPU 与 PIM 单元上执行的 PIM 工作负载，UM-PIM 可将 CPU 时间减少 4.93×，从而平均实现 1.96× 的端到端加速。

## 英文关键词

Processing in Memory (PIM); DRAM; Address Mapping; Data Re-layout

## 中文关键词

存内计算（PIM）；DRAM；地址映射；数据重布局

[返回 Session 6A](index.md) · [ISCA 2024 主页](../index.md)
