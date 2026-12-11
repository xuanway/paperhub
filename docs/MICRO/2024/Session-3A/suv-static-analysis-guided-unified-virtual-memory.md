---
title: "SUV: Static Analysis Guided Unified Virtual Memory"
description: "MICRO 2024 · Session 3A · SUV：静态分析引导的统一虚拟内存"
tags:
  - "MICRO2024"
  - "GPGPU"
  - "Unified Virtual Memory"
  - "Static Analysis"
---

# SUV: Static Analysis Guided Unified Virtual Memory

**中文标题：** SUV：静态分析引导的统一虚拟内存

**所属 Session：** [Session 3A](index.md) · [MICRO 2024](../index.md)

**作者：** Pratheek B, Guilherme Cox, Jan Vesely, Arkaprava Basu

**来源：** MICRO 2024，pp. 293–308；[DOI](https://doi.org/10.1109/MICRO61859.2024.00030)

## 英文摘要

Unified Virtual Memory (UVM) eases GPU programming and enables oversubscription of the limited GPU memory capacity. Unfortunately, UVM may cause significant slowdowns due to thrashing of the GPU memory and overheads of page faults, especially under memory oversubscription. We propose to leverage high-level memory access patterns of CUDA applications to reduce the overheads of UVM. We create SUV, a hybrid framework that leverages compiler-inferred (static analysis) memory access semantics to make proactive memory management decisions where possible and selectively leverages runtime page migrations where needed. It can pin data structures entirely or partially on the GPU memory or CPU's DRAM based on their inferred usefulness and automatically issue software prefetches at kernel boundaries. It also selectively lets parts of data structures migrate on demand onto reserved HBM capacity at runtime. SUV reduces execution times of a variety of applications by 74% over UVM under memory oversubscription.

## 中文摘要

统一虚拟内存（UVM）简化了 GPU 编程，并使得有限的 GPU 内存容量可以被超额使用。然而，UVM 可能因 GPU 内存抖动（thrashing）与缺页开销而导致显著变慢，在内存超额订阅情形下尤为严重。我们提出利用 CUDA 应用的高层访存模式来降低 UVM 的开销。为此我们构建了 SUV，一个混合式框架：它借助编译器推断（静态分析）得到的访存语义，在可行处作出主动的内存管理决策，并在需要处有选择地使用运行时的页迁移。SUV 可根据推断出的有用性，将数据结构整体或部分固定在 GPU 内存或 CPU 的 DRAM 上，并在内核边界自动发起软件预取。它还可在运行时按需让数据结构的一部分迁移到预留的 HBM 容量中。在内存超额订阅情形下，SUV 相比 UVM 将多种应用的执行时间缩短了 74%。

## 英文关键词

GPGPU; UVM; static-analysis; access-counters

## 中文关键词

GPGPU；统一虚拟内存；静态分析；访问计数器

## 代码与研究制品

- 代码仓库：[https://github.com/csl-iisc/SUV-MICRO24](https://github.com/csl-iisc/SUV-MICRO24)
- 研究制品归档：[https://doi.org/10.5281/zenodo.13743918](https://doi.org/10.5281/zenodo.13743918)

以上入口来自论文正文或 Artifact 附录。

[返回 Session 3A](index.md) · [MICRO 2024 主页](../index.md)
