---
title: "ActiveN: A Scalable and Flexibly-programmable Event-driven Neuromorphic Processor"
description: "MICRO 2024 · Session 7C · ActiveN：可扩展且灵活可编程的事件驱动神经形态处理器"
tags:
  - "MICRO2024"
  - "Spiking Neural Networks"
  - "Many-core Architecture"
  - "Active Message"
---

# ActiveN: A Scalable and Flexibly-programmable Event-driven Neuromorphic Processor

**中文标题：** ActiveN：可扩展且灵活可编程的事件驱动神经形态处理器

**所属 Session：** [Session 7C](index.md) · [MICRO 2024](../index.md)

**作者：** Xiaoyi Liu, Zhongzhu Pu, Peng Qu, Weimin Zheng, Youhui Zhang

**来源：** MICRO 2024，pp. 1122–1137；[DOI](https://doi.org/10.1109/MICRO61859.2024.00085)

## 英文摘要

At present, most neuromorphic chips utilize custom circuits and/or on-chip memory to achieve neural computations and parameter storage. However, with the diversified development of brain-inspired applications, this approach faces significant challenges regarding programming flexibility and scalability. To address these issues, we propose a RISC-V-based many-core neuromorphic architecture, ActiveN. Each neuro-core is equipped with an active-message-enabled micro-architecture to support the event-driven programming model of Spiking Neural Networks (SNNs), and the memory subsystem is enhanced to identify sparse data and forward them directly. These mechanisms significantly mitigate the impact of memory latency on performance to enable the storage of synapse data in off-chip (or off-die) bulk storages (e.g., DRAMs, HBMs), which not only improve storage scalability but also increase computing density. Furthermore, the core's instruction set is customized to include a compact and complete set of fixed- and floating-point computing instructions, supporting various neural models and SNN computation algorithms flexibly. End-to-end prototype testing demonstrates that, compared to a state-of-the-art chip based on custom circuitry and on-chip SRAM that also supports event-driven operations, ActiveN can integrate over 10× more processing units (512) with strong scalability to fully utilize memory bandwidth. Additionally, it achieves 7.9 times the performance of this counterpart and 96.6 times the performance of an NVIDIA A100 GPU, while maintaining flexible programmability.

## 中文摘要

目前，多数神经形态芯片利用定制电路和/或片上存储器来实现神经计算与参数存储。然而，随着类脑应用的多样化发展，这种做法在编程灵活性与可扩展性方面面临重大挑战。为解决这些问题，我们提出一种基于 RISC-V 的多核神经形态架构 ActiveN。每个神经核都配备支持活动消息（active message）的微架构，以支撑脉冲神经网络（SNN）的事件驱动编程模型；内存子系统也经增强，可识别稀疏数据并直接转发。这些机制显著缓解了内存时延对性能的影响，从而使突触数据能够存放在片外（或裸片外）大容量存储（例如 DRAM、HBM）中，这不仅提升了存储可扩展性，也提高了计算密度。此外，我们对内核指令集做了定制，纳入一套紧凑而完整的定点与浮点计算指令，灵活支持多种神经模型与 SNN 计算算法。端到端原型测试表明：与同样支持事件驱动操作、基于定制电路与片上 SRAM 的最先进芯片相比，ActiveN 可集成 10× 以上的处理单元（512 个），具备强大可扩展性以充分利用内存带宽；同时它取得该对照芯片 7.9 倍的性能、以及 NVIDIA A100 GPU 96.6 倍的性能，并保持灵活的可编程性。

## 英文关键词

spiking neural networks; many-core architecture; active message

## 中文关键词

脉冲神经网络；众核架构；活动消息

## 代码与研究制品

- 研究制品归档：[https://doi.org/10.5281/zenodo.13729337](https://doi.org/10.5281/zenodo.13729337)

以上入口来自论文正文或 Artifact 附录。

[返回 Session 7C](index.md) · [MICRO 2024 主页](../index.md)
