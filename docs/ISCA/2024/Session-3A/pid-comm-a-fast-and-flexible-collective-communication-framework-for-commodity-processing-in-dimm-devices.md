---
title: "PID-Comm: A Fast and Flexible Collective Communication Framework for Commodity Processing-in-DIMM Devices"
description: "ISCA 2024 · Session 3A · PID-Comm：面向商用存内计算 DIMM 设备的快速灵活集合通信框架"
tags:
  - "ISCA2024"
  - "processing-in-memory"
  - "accelerator"
  - "DRAM"
---

# PID-Comm: A Fast and Flexible Collective Communication Framework for Commodity Processing-in-DIMM Devices

**中文标题：** PID-Comm：面向商用存内计算 DIMM 设备的快速灵活集合通信框架

**所属 Session：** [Session 3A](index.md) · [ISCA 2024](../index.md)

**作者：** Si Ung Noh, Junguk Hong, Chaemin Lim, Seongyeon Park, Jeehyun Kim, Hanjun Kim, Youngsok Kim, Jinho Lee

**来源：** ISCA 2024，pp. 245–260；[DOI](https://doi.org/10.1109/ISCA59077.2024.00027)

## 英文摘要

Recent dual in-line memory modules (DIMMs) are starting to support processing-in-memory (PIM) by associating their memory banks with processing elements (PEs), allowing applications to overcome the data movement bottleneck by offloading memory-intensive operations to the PEs. Many highly parallel applications have been shown to benefit from these PIM-enabled DIMMs, but further speed-up is often limited by the huge overhead of inter-PE collective communication. This mainly comes from the slow CPU-mediated inter-PE communication methods, making it difficult for PIM-enabled DIMMs to accelerate a wider range of applications. Prior studies have tried to alleviate the communication bottleneck, but they lack enough flexibility and performance to be used for a wide range of applications. In this paper, we present PID-Comm, a fast and flexible inter-PE collective communication framework for commodity PIM-enabled DIMMs. The key idea of PID-Comm is to abstract the PEs as a multi-dimensional hypercube and allow multiple instances of inter-PE collective communication between the PEs belonging to certain dimensions of the hypercube. Leveraging this abstraction, PID-Comm first defines eight inter-PE collective communication patterns that allow applications to easily express their complex communication patterns. Then, PID-Comm provides high-performance implementations of the inter-PE collective communication patterns optimized for the DIMMs. Our evaluation using 16 UPMEM DIMMs and representative parallel algorithms shows that PID-Comm greatly improves the performance by up to 5.19× compared to the existing inter-PE communication implementations. The implementation of PID-Comm is available at https://github.com/AIS-SNU/PID-Comm.

## 中文摘要

近期的双列直插式内存模块（DIMM）开始通过将其存储体（memory bank）与处理单元（PE）相关联来支持存内计算（processing-in-memory, PIM），使应用能够把访存密集型操作卸载到 PE，从而克服数据移动瓶颈。已有研究表明，许多高度并行的应用能从这些支持 PIM 的 DIMM 中获益，但进一步的加速往往受限于 PE 间集合通信的巨大开销。这主要源于以 CPU 为中介的 PE 间通信方式速度缓慢，使得支持 PIM 的 DIMM 难以加速更广泛的应用。此前的研究试图缓解这一通信瓶颈，但它们缺乏足够的灵活性与性能，无法适用于广泛的应用。本文提出 PID-Comm，一个面向商用支持 PIM 的 DIMM 的快速且灵活的 PE 间集合通信框架。PID-Comm 的核心思想是将 PE 抽象为一个多维超立方体（hypercube），并允许在属于该超立方体特定维度的 PE 之间进行多个 PE 间集合通信实例。借助这一抽象，PID-Comm 首先定义了八种 PE 间集合通信模式，使应用能够方便地表达其复杂的通信模式。随后，PID-Comm 提供了针对 DIMM 优化的、PE 间集合通信模式的高性能实现。我们使用 16 个 UPMEM DIMM 与具有代表性的并行算法进行评估，结果表明，与现有的 PE 间通信实现相比，PID-Comm 将性能大幅提升，最高达 5.19×。PID-Comm 的实现可在 https://github.com/AIS-SNU/PID-Comm 获取。

## 英文关键词

processing-in-memory; accelerator; DRAM; collective communication

## 中文关键词

存内计算；加速器；DRAM；集合通信

## 代码与研究制品

- 代码仓库：[https://github.com/AIS-SNU/PID-Comm](https://github.com/AIS-SNU/PID-Comm)

以上入口来自论文正文或其 Artifact 附录。

[返回 Session 3A](index.md) · [ISCA 2024 主页](../index.md)
