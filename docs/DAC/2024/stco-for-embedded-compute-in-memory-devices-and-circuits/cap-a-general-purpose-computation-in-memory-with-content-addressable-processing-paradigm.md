---
title: "CAP: A General Purpose Computation-in-memory with Content Addressable Processing Paradigm"
description: "DAC 2024 · STCO for Embedded Compute in Memory Devices and Circuits · CAP：一种采用内容可寻址处理范式的通用存内计算架构"
tags:
  - "DAC2024"
  - "Content addressable memory"
  - "Computation-in-memory"
  - "Associative computing"
---

# CAP: A General Purpose Computation-in-memory with Content Addressable Processing Paradigm

**中文标题：** CAP：一种采用内容可寻址处理范式的通用存内计算架构

**所属 Session：** [STCO for Embedded Compute in Memory Devices and Circuits](index.md) · [DAC 2024](../index.md)

**作者：** Zhiheng Yue, Shaojun Wei, Yang Hu, Shouyi Yin

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a22；[DOI](https://doi.org/10.1145/3649329.3655689)

## 英文摘要

Demands for efficient computing under memory wall have led to computation-in-memory (CIM) accelerators that leverage memory structure to perform in-situ computing. The content addressable memory (CAM) processing is a CIM paradigm that accomplishes general purpose functions, via sequences of search and update operations on CAM. However, the conventional CAM-based CIM is customized for vector-vector operation only and requires long search-update iterations for computing. To mitigate the drawbacks of prior works, this work proposes a content addressable processor (CAP), improving both functionality and performance. CAP supports general purpose inter-vector and intra-vector operations. Respectively, CAP shortens the search and update step latency. Additionally, the sequence order of the searchupdate pair is released by CAP to achieve parallel search-update. CAP is implemented in 22nm CMOS technology with 0.6 mm2 area. By integrating all the techniques, CAP achieves 2.68 × performance improvement over the baseline and also realizes 11.37 TOPs/W energy efficiency and 1.376 TOP/mm2 area efficiency.

## 中文摘要

内存墙之下对高效计算的需求促成了利用存储结构执行原位计算的存内计算（CIM）加速器。内容可寻址存储器（CAM）处理是一种 CIM 范式，通过对 CAM 执行一系列搜索与更新操作来完成通用功能。然而，传统的基于 CAM 的 CIM 仅针对向量-向量操作进行定制，且计算需要冗长的搜索-更新迭代。为缓解已有工作的缺陷，本工作提出一种内容可寻址处理器（CAP），在功能性与性能两方面同时加以改进。CAP 支持通用的向量间与向量内操作。相应地，CAP 缩短了搜索步骤与更新步骤的延迟。此外，CAP 解除了搜索-更新对的顺序约束，以实现并行搜索-更新。CAP 采用 22nm CMOS 技术实现，面积为 0.6 mm²。通过集成上述所有技术，CAP 相较基线实现了 2.68 倍的性能提升，并实现了 11.37 TOPs/W 的能效与 1.376 TOP/mm² 的面积效率。

## 英文关键词

Content addressable memory ; Computation-in-memory ; Associative computing ; General purpose accelerator ; Search-update parallelism

## 中文关键词

内容可寻址存储器；存内计算；关联计算；通用加速器；搜索-更新并行

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
