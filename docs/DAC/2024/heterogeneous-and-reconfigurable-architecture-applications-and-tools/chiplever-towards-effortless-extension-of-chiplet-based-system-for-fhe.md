---
title: "Chiplever: Towards Effortless Extension of Chiplet-based System for Fully Homomorphic Encryption"
description: "DAC 2024 · Heterogeneous and Reconfigurable Architecture: Applications and Tools · Chiplever：面向全同态加密的芯粒系统便捷扩展"
tags:
  - "DAC2024"
  - "Fully Homomorphic Encryption (FHE)"
  - "Chiplet-based System"
  - "Semantics Matching"
---

# Chiplever: Towards Effortless Extension of Chiplet-based System for Fully Homomorphic Encryption

**中文标题：** Chiplever：面向全同态加密的芯粒系统便捷扩展

**所属 Session：** [Heterogeneous and Reconfigurable Architecture: Applications and Tools](index.md) · [DAC 2024](../index.md)

**作者：** Yibo Du, Ying Wang, Bing Li, Fuping Li, Shengwen Liang, Huawei Li, Xiaowei Li, Yinhe Han

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a243；[DOI](https://doi.org/10.1145/3649329.3657321)

## 英文摘要

Fully Homomorphic Encryption (FHE) is one of the most promising privacy-preserving techniques that has drawn increasing attention from academia and industry due to its ideal security. Chiplet-based designs integrate multiple dies into the package delivering high performance and thereby are embraced by the resources-hungry FHE. Despite the chiplet-based system with various specialized accelerators, it falls short in supporting FHE with the novel polynomial operations. For a chiplet-based system that is not tailored for FHE, one common approach to support FHE is designing a new dedicated accelerator, However, this full design-and-build approach overlooks the existing abundant resources of accelerators in the system and incurs repeated customization and resource waste. In this paper, we propose Chiplever, a framework enables effortless extension of Chiplet-based system for FHE. We aim to fully harness the available resources in the room for efficient FHE. To achieve this, Chiplever (1)introduces a specialized extension in I/O Chiplet guided by semantics matching (2)and proposes an efficient allocator featuring specialized dataflow scheduling. (3)Chiplever provides three-step mapping to achieve compiler-level to hardwarelevel support for FHE and optimizes the data communications.

## 中文摘要

全同态加密（FHE）是最具前景的隐私保护技术之一，因其理想的安全性而日益受到学术界与工业界的关注。基于芯粒（chiplet）的设计将多个裸片集成到封装中，从而提供高性能，因而被资源需求旺盛的 FHE 所青睐。尽管基于芯粒的系统配备了各类专用加速器，但在支持采用新型多项式运算的 FHE 方面仍显不足。对于并非为 FHE 量身定制的芯粒系统，支持 FHE 的一种常见做法是设计全新的专用加速器；然而这种“完全设计与构建”的做法忽视了系统中已有的丰富加速器资源，并导致重复定制与资源浪费。本文提出 Chiplever，一个可实现对基于芯粒的系统进行便捷扩展以支持 FHE 的框架。我们的目标是充分驾驭系统中可用的资源，实现高效的 FHE。为此，Chiplever（1）在语义匹配的引导下，在 I/O 芯粒中引入专门的扩展；（2）提出一种高效分配器，具备专用的数据流调度能力；（3）Chiplever 提供三步映射，以实现从编译器级到硬件级对 FHE 的支持，并优化数据通信。

## 英文关键词

Fully Homomorphic Encryption (FHE) ; Chiplet-based System ; Semantics Matching ; Dataflow Scheduling ; I/O Chiplet Extension

## 中文关键词

全同态加密（FHE）；基于芯粒的系统；语义匹配；数据流调度；I/O 芯粒扩展

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
