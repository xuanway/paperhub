---
title: "Ares-Flash: Efficient Parallel Integer Arithmetic Operations Using NAND Flash Memory"
description: "MICRO 2024 · Session 10C · Ares-Flash：利用 NAND 闪存实现高效并行整数算术运算"
tags:
  - "MICRO2024"
  - "In-Memory Computing"
  - "3D NAND"
  - "Near Data Processing"
---

# Ares-Flash: Efficient Parallel Integer Arithmetic Operations Using NAND Flash Memory

**中文标题：** Ares-Flash：利用 NAND 闪存实现高效并行整数算术运算

**所属 Session：** [Session 10C](index.md) · [MICRO 2024](../index.md)

**作者：** Jian Chen, Congming Gao, Youyou Lu, Yuhao Zhang, Jiwu Shu

**来源：** MICRO 2024，pp. 1489–1503；[DOI](https://doi.org/10.1109/MICRO61859.2024.00109)

## 英文摘要

In-Flash Processing (IFP) has been proposed in recent years to realize computation ability inside NAND flash memory. Distinguished from processing-in-memory (PIM) and in-storage-processing (ISP), IFP reduces the data movement starting from the most bottom flash memory medium. It is especially beneficial to those applications that require high processing parallelism (e.g., huge databases, large-scale image processing, etc.). However, IFP works often require expensive extra hardware modification, which brings lots of energy dissipation and area overhead. Recent works, ParaBit and Flash-Cosmos, try to implement calculations using flash memory with minimum hardware modification. But their accomplishments still remain at the level of simple bitwise operations, and thus it prevents their work from being widely adopted. In this work, we propose Ares-Flash, a new technology using flash memory to support more complex integer arithmetic operations (e.g., addition, accumulation, and multiplication). Ares leverages the designed page buffer to perform basic mechanisms: full-adder logic and bit-shift. Moreover, we construct computational operations using dedicated control sequences in the page buffer upon two basic mechanisms. Our experimental results indicate that Ares is highly efficient and significantly mitigates data movement from storage to memory or computing units (e.g., CPUs, GPUs). Quantitatively, Ares averagely improves performance and energy efficiency by 18.58×/9.89× and 97.9×/14× compared to the out-storage-processing/OSP/in-storage-processing/ISP under accumulation tasks with real workloads. It also improves 8.2×/4.5× and 89×/13.2× when performing vector-vector multiplication on real-world workloads.

## 中文摘要

闪存内处理（In-Flash Processing，IFP）近年来被提出，以在 NAND 闪存内部实现计算能力。与存内处理（PIM）和存储内处理（ISP）不同，IFP 从最底层的闪存介质就开始减少数据移动。它对需要高处理并行度的应用（例如超大规模数据库、大规模图像处理等）尤为有利。然而，IFP 工作往往需要昂贵的额外硬件改造，带来大量能耗与面积开销。近期的 ParaBit 与 Flash-Cosmos 尝试以最小的硬件改造在闪存中实现计算，但其成果仍停留在简单按位运算层面，因而难以被广泛采用。本工作提出 Ares-Flash——一种利用闪存支持更复杂整数算术运算（例如加法、累加与乘法）的新技术。Ares 利用所设计的页缓冲（page buffer）实现两项基本机制：全加器逻辑与位移。此外，我们基于这两项基本机制，通过页缓冲中的专用控制序列构造出计算运算。实验结果表明，Ares 高效且显著减少了从存储到内存或计算单元（例如 CPU、GPU）的数据移动。定量而言，在真实工作负载的累加任务下，Ares 相比存储外处理（OSP）与存储内处理（ISP）平均分别将性能提升 18.58×/9.89×、将能效提升 97.9×/14×。在真实工作负载上执行向量—向量乘法时，也分别提升 8.2×/4.5× 与 89×/13.2×。

## 英文关键词

In-memory computing; 3D NNAD; style; flash memory; near data processing

## 中文关键词

存内计算；三维 NAND；闪存；近数据处理

[返回 Session 10C](index.md) · [MICRO 2024 主页](../index.md)
