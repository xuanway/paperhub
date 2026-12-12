---
title: "HIDA: A Hierarchical Dataflow Compiler for High-Level Synthesis"
description: "ASPLOS 2024 · Session 1A · HIDA：面向高层次综合的分层数据流编译器"
tags:
  - "ASPLOS2024"
  - "high-level synthesis"
  - "dataflow architecture"
  - "compiler optimization"
---

# HIDA: A Hierarchical Dataflow Compiler for High-Level Synthesis

**中文标题：** HIDA：面向高层次综合的分层数据流编译器

**所属 Session：** [Session 1A](index.md) · [ASPLOS 2024](../index.md)

**作者：** Hanchen Ye, Hyegang Jun, Deming Chen

**来源：** ASPLOS 2024 第 1 卷，pp. 215–230；[DOI](https://doi.org/10.1145/3617232.3624850)

## 英文摘要

Dataflow architectures are growing in popularity due to their potential to mitigate the challenges posed by the memory wall inherent to the Von Neumann architecture. At the same time, high-level synthesis (HLS) has demonstrated its efficacy as a design methodology for generating efficient dataflow architectures within a short development cycle. However, existing HLS tools rely on developers to explore the vast dataflow design space, ultimately leading to suboptimal designs. This phenomenon is especially concerning as the size of the HLS design grows. To tackle these challenges, we introduce HIDA1, a new scalable and hierarchical HLS framework that can systematically convert an algorithmic description into a dataflow implementation on hardware. We first propose a collection of efficient and versatile dataflow representations for modeling the hierarchical dataflow structure. Capitalizing on these representations, we develop an automated optimizer that decomposes the dataflow optimization problem into multiple levels based on the inherent dataflow hierarchy. Using FPGAs as an evaluation platform, working with a set of neural networks modeled in PyTorch, HIDA achieves up to 8.54× higher throughput compared to the state-of-the-art (SOTA) HLS optimization tool. Furthermore, despite being fully automated and able to handle various applications, HIDA achieves 1.29× higher throughput over the SOTA RTL-based neural network accelerators on an FPGA.

## 中文摘要

数据流架构因其有潜力缓解冯·诺依曼架构固有的存储墙所带来的挑战而日益流行。与此同时，高层次综合（HLS）已证明其作为一种设计方法学的有效性，可以在较短的开发周期内生成高效的数据流架构。然而，现有 HLS 工具依赖开发者自行探索庞大的数据流设计空间，最终导致设计次优。随着 HLS 设计规模增大，这一现象尤为令人担忧。为应对这些挑战，我们提出 HIDA，一个可扩展的分层 HLS 新框架，能够系统地将算法描述转换为硬件上的数据流实现。我们首先提出一组高效且通用的数据流表示，用于建模分层数据流结构。基于这些表示，我们开发了一个自动优化器，依据数据流固有的层次结构将数据流优化问题分解为多个层次。以 FPGA 作为评估平台，针对一组用 PyTorch 建模的神经网络，HIDA 相比最先进（SOTA）的 HLS 优化工具实现了最高 8.54× 的吞吐提升。此外，尽管完全自动化且能处理多种应用，HIDA 在 FPGA 上相比 SOTA 的基于 RTL 的神经网络加速器仍取得 1.29× 的吞吐优势。

## 英文关键词

high-level synthesis ; dataflow architecture ; compiler optimization ; FPGA ; neural network accelerator

## 中文关键词

高层次综合；数据流架构；编译器优化；FPGA；神经网络加速器

[返回 Session 1A](index.md) · [ASPLOS 2024 主页](../index.md)