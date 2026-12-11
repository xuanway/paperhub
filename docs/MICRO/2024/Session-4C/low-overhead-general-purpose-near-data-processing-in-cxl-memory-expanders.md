---
title: "Low-overhead General-purpose Near-Data Processing in CXL Memory Expanders"
description: "MICRO 2024 · Session 4C · CXL 内存扩展器中低开销通用近数据处理"
tags:
  - "MICRO2024"
  - "Near-Data Processing"
  - "CXL"
  - "Memory Expander"
---

# Low-overhead General-purpose Near-Data Processing in CXL Memory Expanders

**中文标题：** CXL 内存扩展器中低开销通用近数据处理

**所属 Session：** [Session 4C](index.md) · [MICRO 2024](../index.md)

**作者：** Hyungkyu Ham, Jeongmin Hong, Geonwoo Park, Yunseon Shin, Okkyun Woo, Wonhyuk Yang, Jinhoon Bae, Eunhyeok Park, Hyojin Sung, Euicheol Lim, Gwangsun Kim

**来源：** MICRO 2024，pp. 594–611；[DOI](https://doi.org/10.1109/MICRO61859.2024.00051)

## 英文摘要

Emerging Compute Express Link (CXL) enables cost-efficient memory expansion beyond the local DRAM of processors. While its CXL.mem protocol provides minimal latency overhead through an optimized protocol stack, frequent CXL memory accesses can result in significant slowdowns for memory-bound applications whether they are latency-sensitive or bandwidth-intensive. The near-data processing (NDP) in the CXL controller promises to overcome such limitations of passive CXL memory. However, prior work on NDP in CXL memory proposes application-specific units that are not suitable for practical CXL memory-based systems that should support various applications. On the other hand, existing CPU or GPU cores are not cost-effective for NDP because they are not optimized for memory-bound applications. In addition, the communication between the host processor and CXL controller for NDP offloading should achieve low latency, but existing CXL.io/PCIe-based mechanisms incur microsecond-scale latency and are not suitable for fine-grained NDP. To achieve high-performance NDP end-to-end, we propose a low-overhead general-purpose NDP architecture for CXL memory referred to as Memory-Mapped NDP (M2NDP), which comprises memory-mapped functions (M2func) and memory-mapped μthreading (M2μthread). M2func is a CXL.mem-compatible low-overhead communication mechanism between the host processor and NDP controller in CXL memory. M2μthread enables low-cost, general-purpose NDP unit design by introducing lightweight μthreads that support highly concurrent execution of kernels with minimal resource wastage. Combining them, M2NDP achieves significant speedups for various workloads by up to 128× (14.5× overall) and reduces energy by up to 87.9% (80.3% overall) compared to baseline CPU/GPU hosts with passive CXL memory.

## 中文摘要

新兴的 Compute Express Link（CXL）使处理器本地 DRAM 之外的内存扩展具备成本效益。虽然其 CXL.mem 协议通过优化后的协议栈带来了极小时延开销，但频繁的 CXL 内存访问会使访存受限应用（无论时延敏感还是带宽密集）明显变慢。CXL 控制器中的近数据处理（NDP）有望克服被动 CXL 内存的这些局限。然而，此前关于 CXL 内存中 NDP 的工作提出的是应用专用单元，不适合需要支持多种应用的实际 CXL 内存系统。另一方面，现有 CPU 或 GPU 核用于 NDP 并不划算，因为它们并未针对访存受限应用优化。此外，主机处理器与 CXL 控制器之间用于 NDP 卸载的通信必须低时延，而现有基于 CXL.io/PCIe 的机制带来微秒级时延，不适合细粒度 NDP。为实现端到端高性能 NDP，我们提出面向 CXL 内存的低开销通用 NDP 架构——内存映射 NDP（Memory-Mapped NDP，M2NDP），它由内存映射函数（M2func）与内存映射微线程（M2μthread）组成。M2func 是一种与 CXL.mem 兼容的低开销通信机制，用于主机处理器与 CXL 内存中 NDP 控制器之间的通信。M2μthread 通过引入轻量级 μthread 支持内核的高并发执行且资源浪费极小，从而实现低成本的通用 NDP 单元设计。二者结合，M2NDP 对多种工作负载最高取得 128×（总体 14.5×）的显著加速，并相比配备被动 CXL 内存的基线 CPU/GPU 主机最多降低 87.9%（总体 80.3%）的能耗。

## 英文关键词

Near-data processing; CXL; Memory expander

## 中文关键词

近数据处理；CXL；内存扩展器

[返回 Session 4C](index.md) · [MICRO 2024 主页](../index.md)
