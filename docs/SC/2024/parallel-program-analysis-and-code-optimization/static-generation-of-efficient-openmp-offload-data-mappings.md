---
title: "Static Generation of Efficient OpenMP Offload Data Mappings"
description: "SC 2024 · Parallel Program Analysis and Code Optimization · 高效 OpenMP 卸载数据映射的静态生成"
tags:
  - "SC2024"
  - "Accelerators"
  - "Compilers"
  - "Heterogeneous Computing"
---

# Static Generation of Efficient OpenMP Offload Data Mappings

**中文标题：** 高效 OpenMP 卸载数据映射的静态生成

**所属 Session：** [Parallel Program Analysis and Code Optimization](index.md) · [SC 2024](../index.md)

**作者：** Luke Marzen, Akash Dutta, Ali Jannesari

**来源：** SC 2024，pp. 543–557；[DOI](https://doi.org/10.1109/SC41406.2024.00041)

## 英文摘要

Increasing heterogeneity in HPC architectures and compiler advancements have led to OpenMP being frequently used to enable computations on heterogeneous devices. However, the efficient movement of data on heterogeneous computing platforms is crucial for achieving high utilization. Programmers must explicitly map data between the host and connected accelerator devices to achieve efficient data movement. Ensuring efficient data transfer requires programmers to reason about complex data flow. This can be a laborious and error-prone process since the programmer must keep a mental model of data validity and lifetime spanning multiple data environments. We present a static analysis tool, OMPDart (OpenMP Data Reduction Tool), for OpenMP programs that models data dependencies between host and device regions and applies source code transformations to achieve efficient data transfer. Our evaluations on nine HPC benchmarks demonstrate that OMPDart is capable of generating effective data mapping constructs that substantially reduce data transfer between host and device.

## 中文摘要

HPC 架构异构性的不断增强以及编译器的进步，使 OpenMP 常被用于在异构设备上执行计算。然而，在异构计算平台上高效地移动数据对于实现高利用率至关重要。程序员必须显式地在主机与所连接的加速器设备之间映射数据，才能实现高效的数据移动。确保高效的数据传输要求程序员对复杂的数据流进行推理。由于程序员必须在跨越多个数据环境的情况下维持关于数据有效性与生命周期的心理模型，这可能是一个既费力又易出错的过程。我们提出一种针对 OpenMP 程序的静态分析工具 OMPDart（OpenMP Data Reduction Tool），它建模主机区域与设备区域之间的数据依赖关系，并应用源代码转换以实现高效的数据传输。我们在九个 HPC 基准测试上的评估表明，OMPDart 能够生成有效的数据映射构造，大幅减少主机与设备之间的数据传输。

## 英文关键词

High performance computing, Parallel programming, Data transfer, Static analysis, GPU, Performance optimization, Heterogeneous computing, OpenMP

## 中文关键词

高性能计算；并行编程；数据传输；静态分析；GPU；性能优化；异构计算；OpenMP

[返回 Parallel Program Analysis and Code Optimization](index.md) · [SC 2024 主页](../index.md)
