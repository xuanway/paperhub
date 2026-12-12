---
title: "UNR: Unified Notifiable RMA Library for HPC"
description: "SC 2024 · Scale–Out Interconnects · UNR：面向 HPC 的统一可通知 RMA 库"
tags:
  - "SC2024"
  - "Data Compression"
  - "Data Movement and Memory"
  - "Distributed Computing"
---

# UNR: Unified Notifiable RMA Library for HPC

**中文标题：** UNR：面向 HPC 的统一可通知 RMA 库

**所属 Session：** [Scale–Out Interconnects](index.md) · [SC 2024](../index.md)

**作者：** Guangnan Feng, Jiabin Xie, Dezun Dong, Yutong Lu

**来源：** SC 2024，pp. 1681–1695；[DOI](https://doi.org/10.1109/SC41406.2024.00111)

## 英文摘要

Remote Memory Access (RMA) enables direct access to remote memory to achieve high performance for HPC applications. However, most modern parallel programming models lack schemes for the remote process to detect the completion of RMA operations. Many previous works have proposed programming models and extensions to notify the communication peer, but they did not solve the multi-NIC aggregation, portability, hardware-software co-design, and usability problems. In this work, we proposed a Unified Notifiable RMA (UNR) library for HPC to address these challenges. In addition, we demonstrate the best practice of utilizing UNR within a real-world scientific application, PowerLLEL. We deployed UNR across four HPC systems, each with a different interconnect. The results show that PowerLLEL powered by UNR achieves up to a 36% acceleration on 1728 nodes of the Tianhe-Xingyi supercomputing system.

## 中文摘要

远程内存访问（RMA）能够直接访问远程内存，从而为 HPC 应用实现高性能。然而，大多数现代并行编程模型缺少让远程进程检测 RMA 操作完成的机制。许多先前工作提出了通知通信对端的编程模型和扩展，但未能解决多网卡聚合、可移植性、软硬件协同设计以及易用性等问题。在本工作中，我们提出了面向 HPC 的统一可通知 RMA（UNR）库来应对这些挑战。此外，我们展示了在实际科学应用 PowerLLEL 中使用 UNR 的最佳实践。我们在四套 HPC 系统上部署了 UNR，每套系统具有不同的互连。结果表明，由 UNR 支持的 PowerLLEL 在 Tianhe-Xingyi 超级计算系统的 1728 个节点上实现了高达 36% 的加速。

## 英文关键词

Remote Memory Access, Communication Optimization, Synchronization, Parallel Programming Model, MPI

## 中文关键词

远程内存访问；通信优化；同步；并行编程模型；MPI

[返回 Scale–Out Interconnects](index.md) · [SC 2024 主页](../index.md)
