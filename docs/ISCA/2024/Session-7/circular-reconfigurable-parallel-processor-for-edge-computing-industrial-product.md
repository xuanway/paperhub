---
title: "Circular Reconfigurable Parallel Processor for Edge Computing : Industrial Product ✶"
description: "ISCA 2024 · Session 7 · 面向边缘计算的环形可重构并行处理器（工业产品）"
tags:
  - "ISCA2024"
  - "Edge Computing"
  - "CGRA"
  - "Industrial Product"
---

# Circular Reconfigurable Parallel Processor for Edge Computing : Industrial Product ✶

**中文标题：** 面向边缘计算的环形可重构并行处理器（工业产品）

**所属 Session：** [Session 7](index.md) · [ISCA 2024](../index.md)

**作者：** Yuan Li, Jianbin Zhu, Yao Fu, Yu Lei, Toshio Nagata, Ryan Braidwood, Haohuan Fu, Juepeng Zheng, Wayne Luk, Hongxiang Fan

**来源：** ISCA 2024，pp. 863–875；[DOI](https://doi.org/10.1109/ISCA59077.2024.00067)

## 英文摘要

Graphics Processing Units (GPUs) have emerged as the predominant hardware platforms for massively parallel computing. However, their inherent von-Neumann architecture still suffers performance inefficiency stemming from the sequential instruction execution and frequent data transfer overheads within the memory system. These intrinsic architectural flaws lead to heavy overhead on the latency, area, and energy efficiency, rendering GPUs sub-optimal for edge computing applications. To tackle these challenges, this paper introduces a novel circular Reconfigurable Parallel Processor (RPP) to enable massively parallel applications in edge computing with high efficiency. RPP features a novel circular array of reconfigurable compute engines, enabling efficient streaming dataflow processing. In contrast to traditional Coarse Grained Reconfigurable Architecture (CGRA), the circular network topology of RPP is formed by linear switch networks with an innovative gasket memory, which reduces complicated network routing overheads while allowing versatile datapath mapping and optimized data reuse. A dedicated hierarchical memory system is proposed to support different memory access patterns and address mapping strategies, enabling flexible data access with high memory efficiency. Several hardware optimizations are further introduced to improve hardware utilization and performance such as concurrent kernel execution, register split&refill and heterogeneous scalar&vector computing. To fully utilize the hardware capability of RPP, we develop an end-to-end software stack consisting of a compiler, run-time environment, and different RPP libraries. This software stack is designed to be compatible with the GPGPU computing paradigm, enhancing its potential for broader adoption. Fabricated in a 14nm process, RPP occupies an area of 119 mm2 and operates at a maximum power of 15W with a 1GHz clock frequency. From the run-time measurement of various workloads, RPP achieves up to 27.5× higher energy efficiency than Nvidia edge GPUs in deep learning inference and up to 14062× lower latency than AMD Ryzen 5 CPU in linear algebra operations.

## 中文摘要

图形处理器（GPU）已成为大规模并行计算的主流硬件平台。然而，其固有的冯·诺依曼（von-Neumann）架构仍因顺序的指令执行以及存储系统内频繁的数据传输开销而存在性能低效问题。这些内在的架构缺陷在时延、面积和能效方面造成沉重的开销，使 GPU 对于边缘计算应用而言并非最优选择。为应对这些挑战，本文提出一种新颖的环形可重构并行处理器（circular Reconfigurable Parallel Processor，RPP），以在边缘计算中高效地支持大规模并行应用。RPP 采用新颖的环形可重构计算引擎阵列，能够高效地进行流式数据流（streaming dataflow）处理。与传统粗粒度可重构架构（Coarse Grained Reconfigurable Architecture，CGRA）不同，RPP 的环形网络拓扑由线性交换网络配合一种创新的垫圈式存储器（gasket memory）构成，这在降低复杂网络路由开销的同时，允许灵活多样的数据通路映射与优化的数据重用。我们提出了一套专用的层次化存储系统，以支持不同的访存模式与地址映射策略，从而实现高存储效率的灵活数据访问。本文还进一步引入若干硬件优化以提升硬件利用率和性能，例如并发内核执行、寄存器拆分与回填（register split&refill），以及异构标量与向量计算。为充分利用 RPP 的硬件能力，我们开发了一套端到端软件栈，其中包括编译器、运行时环境以及各类 RPP 库。该软件栈被设计为与 GPGPU 计算范式相兼容，从而提升了其被更广泛采用的潜力。RPP 采用 14nm 工艺制造，芯片面积为 119 mm²，在 1GHz 时钟频率下以最高 15W 的功耗工作。基于多种工作负载的运行实测，在深度学习推理中，RPP 的能效比 Nvidia 边缘 GPU 最高提升 27.5×；在线性代数运算中，相比 AMD Ryzen 5 CPU，其时延最高可降低 14062×。

## 英文关键词

（原文未给出关键词）

## 中文关键词

边缘计算；可重构并行处理器；粗粒度可重构架构；流式数据流处理；能效

[返回 Session 7](index.md) · [ISCA 2024 主页](../index.md)
