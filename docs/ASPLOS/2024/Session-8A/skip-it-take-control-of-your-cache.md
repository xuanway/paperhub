---
title: "Skip It: Take Control of Your Cache!"
description: "ASPLOS 2024 · Session 8A · Skip It：掌控你的缓存！"
tags:
  - "ASPLOS2024"
  - "microarchitecture"
  - "cache coherence"
  - "out-of-order"
---

# Skip It: Take Control of Your Cache!

**中文标题：** Skip It：掌控你的缓存！

**所属 Session：** [Session 8A](index.md) · [ASPLOS 2024](../index.md)

**作者：** Shashank Anand, Michal Friedman, Michael Giardino, Gustavo Alonso

**来源：** ASPLOS 2024 第 2 卷，pp. 1077–1094；[DOI](https://doi.org/10.1145/3620665.3640407)

## 英文摘要

Mechanisms to explicitly manage the presence of data in caches are fundamental for the correctness and performance of modern systems. These operations, while critical, often incur significant performance penalties even when carefully used. Moreover, these mechanisms are implemented in proprietary and often undocumented hardware, so research into optimizations and novel designs is mostly limited to slow, simplified software simulations. In this paper, we design microarchitectural extensions to support two types of user-controlled cache writebacks to main memory. Furthermore, we propose Skip It, a mechanism built on top of our extensions that substantially reduces redundant writebacks. We implemented these designs on the open-source BOOM out-of-order RISC-V CPU. The performance in hardware is ≈100 cycles which favorably compares to similar operations in commercially available server-class platforms. In addition, Skip It performs as well as or better than state-of-the-art software techniques for avoiding unnecessary writebacks.

## 中文摘要

显式管理数据在缓存中存在的机制，对现代系统的正确性与性能至关重要。这些操作虽然关键，但即使被谨慎使用，也常常带来显著的性能损失。此外，这些机制实现于专有且往往没有文档的硬件中，因此针对优化和新设计的研究大多局限于缓慢、简化的软件仿真。在本文中，我们设计了微架构扩展，以支持两类由用户控制的、向主存的缓存回写。此外，我们提出 Skip It，一个构建在我们的扩展之上的机制，可大幅减少冗余回写。我们在开源 BOOM 乱序 RISC-V CPU 上实现了这些设计。硬件中的性能约为 100 个周期，与商用服务器级平台中的类似操作相比具有优势。此外，Skip It 的表现与最先进的避免不必要回写的软件技术相当或更好。

## 英文关键词

microarchitecture ; cache coherence ; out-of-order ; multicore ; cacheline flush ; fence ; non-volatile memory ; FPGA simulation ; RISC-V

## 中文关键词

微架构；缓存一致性；乱序执行；多核；缓存行刷新；栅栏；非易失性内存；FPGA 仿真；RISC-V

[返回 Session 8A](index.md) · [ASPLOS 2024 主页](../index.md)