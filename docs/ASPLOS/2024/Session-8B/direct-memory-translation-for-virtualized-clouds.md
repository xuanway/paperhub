---
title: "Direct Memory Translation for Virtualized Clouds"
description: "ASPLOS 2024 · Session 8B · 面向虚拟化云环境的直接内存翻译"
tags:
  - "ASPLOS2024"
  - "Cloud Computing"
  - "Virtualization"
  - "Virtual Memory"
---

# Direct Memory Translation for Virtualized Clouds

**中文标题：** 面向虚拟化云环境的直接内存翻译

**所属 Session：** [Session 8B](index.md) · [ASPLOS 2024](../index.md)

**作者：** Jiyuan Zhang, Weiwei Jia, Siyuan Chai, Peizhe Liu, Jongyul Kim, Tianyin Xu

**来源：** ASPLOS 2024 第 2 卷，pp. 287–304；[DOI](https://doi.org/10.1145/3620665.3640358)

## 英文摘要

Virtual memory translation has become a key performance bottleneck of memory-intensive workloads in virtualized cloud environments. On the x86 architecture, a nested translation needs to sequentially fetch up to 24 page table entries (PTEs). This paper presents Direct Memory Translation (DMT), a hardware-software extension for x86-based virtual memory that minimizes translation overhead while maintaining backward compatibility with x86. In DMT, the OS manages last-level PTEs in a contiguous physical memory region, termed Translation Entry Areas (TEAs). DMT establishes a direct mapping from each virtual page in a Virtual Memory Area (VMA) to the corresponding PTE in a TEA. Since processes manage memory with a handful of major VMAs, the mapping can be maintained per VMA and effectively stored in a few dedicated registers. DMT further optimizes virtualized memory translation via guest-host cooperation by directly allocating guest TEAs in physical memory, bypassing intermediate virtualization layers. DMT is inherently scalable—it takes one, two, and three memory references in native, virtualized, and nested virtualized setups. Its scalability enables hardware-assisted translation for nested virtualization. Our evaluation shows that DMT significantly speeds up page walks by an average of 1.58x (1.65x with THP) in a virtualized setup, resulting in 1.20x (1.14x with THP) speedup of application execution on average.

## 中文摘要

虚拟内存地址翻译已成为虚拟化云环境中内存密集型工作负载的关键性能瓶颈。在 x86 架构上，嵌套翻译需要顺序获取最多 24 个页表项（PTE）。本文提出 Direct Memory Translation（DMT），一种面向 x86 虚拟内存的软硬件扩展，在保持与 x86 向后兼容的同时最小化翻译开销。在 DMT 中，操作系统在一个称为翻译项区域（Translation Entry Areas，TEA）的连续物理内存区域中管理末级 PTE。DMT 建立从虚拟内存区域（VMA）中每个虚拟页到 TEA 中对应 PTE 的直接映射。由于进程用少数几个主要 VMA 管理内存，该映射可以按 VMA 维护，并有效地存储在少量专用寄存器中。DMT 进一步通过客户机-宿主机协作优化虚拟化内存翻译：在物理内存中直接分配客户机 TEA，绕过中间虚拟化层。DMT 具有内在的可扩展性——在原生、虚拟化和嵌套虚拟化设置下分别只需一次、两次和三次内存引用。其可扩展性使嵌套虚拟化的硬件辅助翻译成为可能。我们的评估表明，DMT 在虚拟化设置下将页表遍历平均加速 1.58x（使用 THP 时为 1.65x），从而使应用执行平均加速 1.20x（使用 THP 时为 1.14x）。

## 英文关键词

Cloud Computing ; Virtualization ; Virtual Memory ; Address Translation

## 中文关键词

云计算；虚拟化；虚拟内存；地址翻译

[返回 Session 8B](index.md) · [ASPLOS 2024 主页](../index.md)