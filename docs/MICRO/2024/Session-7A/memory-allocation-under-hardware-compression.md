---
title: "Memory Allocation Under Hardware Compression"
description: "MICRO 2024 · Session 7A · 硬件压缩下的内存分配"
tags:
  - "MICRO2024"
  - "Hardware Compression"
  - "Memory Management"
---

# Memory Allocation Under Hardware Compression

**中文标题：** 硬件压缩下的内存分配

**所属 Session：** [Session 7A](index.md) · [MICRO 2024](../index.md)

**作者：** Muhammad Laghari, Yuqing Liu, Gagandeep Panwar, David Bears, Chandler Jearls, Raghavendra Srinivas, Esha Choukse, Kirk W. Cameron, Ali R. Butt, Xun Jian

**来源：** MICRO 2024，pp. 966–982；[DOI](https://doi.org/10.1109/MICRO61859.2024.00075)

## 英文摘要

As the scaling of memory density slows physically, a promising solution to scale memory logically by enhancing the CPU's memory controller to encode and store data more densely in memory. This is known as hardware memory compression. Hardware memory compression decouples OS-managed physical memory from actual memory (i.e., DRAM): the memory controller spends a dynamically varying amount of DRAM on each physical page, depending on the compressibility of the page's content. The newly-decoupled actual memory effectively forms a new layer of memory beyond the traditional layers of virtual, pseudo-physical, and physical memory. We note unlike these traditional memory layers, each with its own specialized allocation interface (e.g., malloc/mmap for virtual memory, page tables+MMU for physical memory), this new layer of memory introduced by hardware memory compression still awaits its own unique memory allocation interface; its absence makes the allocation of actual memory imprecise and, sometimes, even impossible. Imprecisely allocating less actual memory, and/or unable to allocate more, can harm performance. Even imprecisely allocating more actual memory to some jobs can be harmful as it can result in allocating less actual memory to other jobs in highly-occupied memory systems, where compression is useful. To restore precise memory allocation, we design a new memory allocation specialized for this new layer of memory and, subsequently, architect a new MMU-like component in the memory controller and tackle the corresponding design challenges. We create a full-system FPGA prototype of a hardware-compressed memory system with precise memory allocation. Our evaluations using the prototype show that jobs perform stably under colocation. The performance variation is only 1%-2%; in comparison, it is 19%-89% under the prior art.

## 中文摘要

随着内存密度在物理上提升趋缓，一种有前景的方案是通过在逻辑上扩展内存，即增强 CPU 的内存控制器，使数据以更高密度编码后存入内存——这被称为硬件内存压缩。硬件内存压缩将操作系统管理的物理内存与实际内存（即 DRAM）解耦：内存控制器在每个物理页上花费的 DRAM 容量是动态变化的，取决于该页内容的可压缩程度。这种新解耦出来的“实际内存”，实际上在传统的虚拟内存、伪物理内存与物理内存层次之外形成了新的一层内存。我们注意到，与这些各有专门分配接口（例如虚拟内存的 malloc/mmap、物理内存的页表+MMU）的传统内存层次不同，硬件内存压缩引入的这一新内存层仍缺少专属的内存分配接口；这一缺失使实际内存的分配变得不精确，有时甚至无法进行。不精确地少分配实际内存、或无法多分配，都会损害性能；而在内存高度紧张、压缩真正有用的系统中，即便只是不精确地给某些作业多分配了实际内存，也会因导致其他作业少得实际内存而造成危害。为恢复精确的内存分配，我们为这一新内存层设计了一种新的内存分配机制，并随之在内存控制器中构建了一个类 MMU 的新组件，同时应对相应的设计挑战。我们制作了具备精确内存分配的硬件压缩内存系统的全系统 FPGA 原型。基于原型的评估表明，各作业在共置运行下性能稳定，性能波动仅 1%–2%；相比之下，此前技术下波动为 19%–89%。

## 英文关键词

Hardware compression; memory management

## 中文关键词

硬件压缩；内存管理

[返回 Session 7A](index.md) · [MICRO 2024 主页](../index.md)
