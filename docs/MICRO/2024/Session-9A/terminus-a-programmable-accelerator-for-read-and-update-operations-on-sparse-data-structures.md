---
title: "Terminus: A Programmable Accelerator for Read and Update Operations on Sparse Data Structures"
description: "MICRO 2024 · Session 9A · Terminus：面向稀疏数据结构读取与更新操作的可编程加速器"
tags:
  - "MICRO2024"
  - "Accelerators"
  - "Multicore Architectures"
  - "Reconfigurable Architectures"
---

# Terminus: A Programmable Accelerator for Read and Update Operations on Sparse Data Structures

**中文标题：** Terminus：面向稀疏数据结构读取与更新操作的可编程加速器

**所属 Session：** [Session 9A](index.md) · [MICRO 2024](../index.md)

**作者：** Hyun Ryong Lee, Daniel Sanchez

**来源：** MICRO 2024，pp. 1233–1246；[DOI](https://doi.org/10.1109/MICRO61859.2024.00092)

## 英文摘要

Sparse data structures like hash tables, trees, or compressed tensors are ubiquitous, but operations on these structures are expensive and inefficient on current systems. Prior work has proposed hardware acceleration for these operations, but these techniques have two key shortcomings: they limit the types of data structures they support, and they focus on reads but do not support fine-grained updates to these structures. We present Terminus, a programmable accelerator for read and update operations on sparse data structures. Terminus extends each general-purpose core with a programmable dataflow engine capable of accelerating a wide range of structures and operations. Terminus engines are flexible yet simple, as they focus on common operations and defer rare, complex ones to cores. Terminus features a simple concurrency control mechanism based on address ranges that enables safe updates while preserving parallelism. We evaluate Terminus on serial and parallel benchmarks on a wide range of sparse data structures. Terminus improves performance by gmean 7.4× over a CPU baseline, showing that Terminus can accelerate fine-grained reads and writes that were previously not possible in prior accelerators for sparse structures.

## 中文摘要

哈希表、树、压缩张量等稀疏数据结构无处不在，但对这些结构的操作在现有系统上代价高且效率低。此前工作已提出针对这些操作的硬件加速，但这些技术有两个关键短板：它们限制了所支持的数据结构类型，并且只关注读取，而不支持对这些结构进行细粒度更新。我们提出 Terminus——一个面向稀疏数据结构读取与更新操作的可编程加速器。Terminus 为每个通用核扩展了一个可编程数据流引擎，能够加速范围广泛的多种结构与操作。Terminus 引擎灵活而简洁：它们聚焦于常见操作，而将罕见、复杂的操作交回给核处理。Terminus 具备一种基于地址区间的简洁并发控制机制，从而在保留并行度的同时支持安全更新。我们在多种稀疏数据结构上以串行与并行基准对 Terminus 进行评估。Terminus 相比 CPU 基线取得几何平均 7.4× 的性能提升，表明它能够加速此前稀疏结构加速器无法实现的细粒度读写。

## 英文关键词

accelerators; multicore architectures and systems; reconfigurable architectures and systems

## 中文关键词

加速器；多核架构与系统；可重构架构与系统

[返回 Session 9A](index.md) · [MICRO 2024 主页](../index.md)
