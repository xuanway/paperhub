---
title: "PyPIM: Integrating Digital Processing-in-Memory from Microarchitectural Design to Python Tensors"
description: "MICRO 2024 · Session 11C · PyPIM：从微架构设计到 Python 张量的数字存内处理一体化"
tags:
  - "MICRO2024"
  - "Processing-in-Memory"
  - "Python"
  - "Microarchitecture"
---

# PyPIM: Integrating Digital Processing-in-Memory from Microarchitectural Design to Python Tensors

**中文标题：** PyPIM：从微架构设计到 Python 张量的数字存内处理一体化

**所属 Session：** [Session 11C](index.md) · [MICRO 2024](../index.md)

**作者：** Orian Leitersdorf, Ronny Ronen, Shahar Kvatinsky

**来源：** MICRO 2024，pp. 1632–1647；[DOI](https://doi.org/10.1109/MICRO61859.2024.00119)

## 英文摘要

Digital processing-in-memory (PIM) architectures mitigate the memory wall problem by facilitating parallel bitwise operations directly within the memory. Recent works have demonstrated their algorithmic potential for accelerating data-intensive applications; however, there remains a significant gap in the programming model and microarchitectural design. This is further exacerbated by aspects unique to memristive PIM such as partitions and operations across both directions of the memory array. To address this gap, this paper provides an end-to-end architectural integration of digital memristive PIM from a high-level Python library for tensor operations (similar to NumPy and PyTorch) to the low-level microarchitectural design. We begin by proposing an efficient microarchitecture and instruction set architecture (ISA) that bridge the gap between the low-level control periphery and an abstraction of PIM parallelism. We subsequently propose a PIM development library that converts high-level Python to ISA instructions and a PIM driver that translates ISA instructions into PIM micro-operations. We evaluate PyPIM via a cycle-accurate simulator on a wide variety of benchmarks that both demonstrate the versatility of the Python library and the performance compared to theoretical PIM bounds. Overall, PyPIM drastically simplifies the development of PIM applications and enables the conversion of existing tensor-oriented Python programs to PIM with ease.

## 中文摘要

数字存内处理（PIM）架构通过在内存内部支持并行按位运算，缓解了内存墙问题。近期工作已展示了其在加速数据密集型应用方面的算法潜力；然而，在编程模型与微架构设计之间仍存在显著鸿沟。忆阻 PIM 特有的若干方面（例如分区，以及沿存储阵列两个方向的操作）进一步加剧了这一鸿沟。为弥合该鸿沟，本文提供了数字忆阻 PIM 的端到端架构集成：从面向张量运算的高层 Python 库（类似 NumPy 与 PyTorch）一直贯通到低层微架构设计。我们首先提出高效的微架构与指令集架构（ISA），以连接底层控制外围电路与 PIM 并行性抽象之间的鸿沟。随后我们提出一个 PIM 开发库，可将高层 Python 转换为 ISA 指令；并提出一个 PIM 驱动，将 ISA 指令翻译为 PIM 微操作。我们通过周期精确模拟器在多种基准上评估 PyPIM，既展示了该 Python 库的通用性，也展示了相对 PIM 理论上界的性能表现。总体而言，PyPIM 大幅简化了 PIM 应用的开发，并使现有面向张量的 Python 程序能够轻松转换为 PIM 程序。

## 英文关键词

processing-in-memory; memristive PIM; instruction set architecture; Python; tensor operations

## 中文关键词

存内处理；忆阻 PIM；指令集架构；Python；张量运算

## 代码与研究制品

- 研究制品归档：[https://doi.org/10.5281/zenodo.13733284](https://doi.org/10.5281/zenodo.13733284)

以上入口来自论文正文或 Artifact 附录。

[返回 Session 11C](index.md) · [MICRO 2024 主页](../index.md)
