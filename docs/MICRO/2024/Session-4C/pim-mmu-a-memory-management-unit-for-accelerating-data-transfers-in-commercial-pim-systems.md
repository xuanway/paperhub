---
title: "PIM-MMU: A Memory Management Unit for Accelerating Data Transfers in Commercial PIM Systems"
description: "MICRO 2024 · Session 4C · PIM-MMU：加速商用 PIM 系统数据传输的内存管理单元"
tags:
  - "MICRO2024"
  - "Processing-in-Memory"
  - "Near-Memory Processing"
  - "Parallel Architecture"
---

# PIM-MMU: A Memory Management Unit for Accelerating Data Transfers in Commercial PIM Systems

**中文标题：** PIM-MMU：加速商用 PIM 系统数据传输的内存管理单元

**所属 Session：** [Session 4C](index.md) · [MICRO 2024](../index.md)

**作者：** Dongjae Lee, Bongjoon Hyun, Taehun Kim, Minsoo Rhu

**来源：** MICRO 2024，pp. 627–642；[DOI](https://doi.org/10.1109/MICRO61859.2024.00053)

## 英文摘要

Processing-in-memory (PIM) has emerged as a promising solution for accelerating memory-intensive workloads as they provide high memory bandwidth to the processing units. This approach has drawn attention not only from the academic community but also from the industry, leading to the development of real-world commercial PIM devices. In this work, we first conduct an in-depth characterization on UPMEM's general-purpose PIM system and analyze the bottlenecks caused by the data transfers across the DRAM and PIM address space. Our characterization study reveals several critical challenges associated with DRAM↔PIM data transfers in memory bus integrated PIM systems, for instance, its high CPU core utilization, high power consumption, and low read/write throughput for both DRAM and PIM. Driven by our key findings, we introduce the PIM-MMU architecture which is a hardware/software co-design that enables energy-efficient DRAM↔PIM transfers for PIM systems. PIM-MMU synergistically combines a hardware-based data copy engine, a PIM-optimized memory scheduler, and a heterogeneity-aware memory mapping function, the utilization of which is supported by our PIM-MMU software stack, significantly improving the efficiency of DRAM↔PIM data transfers. Experimental results show that PIM-MMU improves the DRAM↔PIM data transfer throughput by an average 4.1× and enhances its energy-efficiency by 4.1×, leading to a 2.2× end-to-end speedup for real-world PIM workloads.

## 中文摘要

存内处理（PIM）已成为加速访存密集型工作负载的一条有前景的途径，因为它能为处理单元提供高内存带宽。该思路不仅吸引了学术界，也吸引了工业界，催生了真实的商用 PIM 器件。本文首先对 UPMEM 的通用 PIM 系统进行深入刻画，分析跨 DRAM 与 PIM 地址空间的数据传输所造成的瓶颈。我们的刻画研究揭示了内存总线集成式 PIM 系统中 DRAM↔PIM 数据传输相关的若干关键挑战，例如 CPU 核利用率高、功耗高，以及 DRAM 与 PIM 两侧读写吞吐低。基于这些关键发现，我们提出 PIM-MMU 架构——一种软硬件协同设计，使 PIM 系统能够高能效地完成 DRAM↔PIM 数据传输。PIM-MMU 将基于硬件的数据拷贝引擎、面向 PIM 优化的内存调度器与异构感知的内存映射功能协同结合起来，并由我们的 PIM-MMU 软件栈加以利用，从而显著提升 DRAM↔PIM 数据传输效率。实验结果表明，PIM-MMU 将 DRAM↔PIM 数据传输吞吐平均提升 4.1×、能效提升 4.1×，并为真实 PIM 工作负载带来 2.2× 的端到端加速。

## 英文关键词

Processing-in-memory; near-memory processing; parallel architecture

## 中文关键词

存内处理；近存处理；并行架构

[返回 Session 4C](index.md) · [MICRO 2024 主页](../index.md)
