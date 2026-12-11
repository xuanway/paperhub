---
title: "Uncovering Real GPU NoC Characteristics: Implications on Interconnect Architecture"
description: "MICRO 2024 · Session 6B · 揭示真实 GPU 片上网络特性及其对互连架构的启示"
tags:
  - "MICRO2024"
  - "GPU"
  - "Network-on-Chip"
  - "Timing Side-Channel Attack"
---

# Uncovering Real GPU NoC Characteristics: Implications on Interconnect Architecture

**中文标题：** 揭示真实 GPU 片上网络特性及其对互连架构的启示

**所属 Session：** [Session 6B](index.md) · [MICRO 2024](../index.md)

**作者：** Zhixian Jin, Christopher Rocca, Jiho Kim, Hans Kasan, Minsoo Rhu, Ali Bakhoda, Tor M. Aamodt, John Kim

**来源：** MICRO 2024，pp. 885–898；[DOI](https://doi.org/10.1109/MICRO61859.2024.00070)

## 英文摘要

A critical component of high-throughput processors such as GPUs is the network-on-chip (NoC) that interconnects the large number of cores and the memory partitions together. In this work, we provide a detailed analysis, in terms of latency and bandwidth, of real GPU NoC across several generations of modern NVIDIA GPUs. Our analysis identifies how non-uniform latency exists between the cores and the memory partitions based on their physical location in the GPU. The non-uniformity can result in up to approximately 70% difference in on-chip latency. In comparison, the bandwidth provided from the cores to the memory partitions is approximately uniform. However, recent GPUs that consist of multiple GPU "partitions" present different on-chip latency and bandwidth characteristics when communicating between the partitions. Based on our analysis of real GPU interconnect, we discuss potential implications including its impact on timing used in side-channel attacks as well as NoC microarchitectures. We show how the non-uniform latency can be exploited in a timing side-channel attack within a GPU as the core location impacts performance (or timing). In addition, proper understanding (and proper assumptions) of GPU NoC is critical to ensure a network that does not bottleneck the overall system performance.

## 中文摘要

高吞吐处理器（如 GPU）的一个关键部件是片上网络（NoC），它把大量计算核心与内存分区互连起来。本文针对多代现代 NVIDIA GPU，对真实 GPU NoC 的时延与带宽进行了细致分析。我们的分析揭示了核心与内存分区之间，因在 GPU 中物理位置不同而存在非均匀时延——这种非均匀性可使片上时延相差多达约 70%。相比之下，从核心到内存分区的带宽大致是均匀的。然而，由多个 GPU“分区”构成的新近 GPU，在分区之间通信时呈现出不同的片上时延与带宽特性。基于对真实 GPU 互连的分析，我们讨论了若干潜在影响，包括其对侧信道攻击所利用的时序的影响，以及对 NoC 微架构的启示。我们展示了核心位置如何影响性能（即时序），从而使得这一非均匀时延可在 GPU 内被用于时序侧信道攻击。此外，对 GPU NoC 的正确理解（与正确假设）对于确保网络不成为整体系统性能瓶颈至关重要。

## 英文关键词

GPU; network-on-chip; timing side-channel attack

## 中文关键词

GPU；片上网络；时序侧信道攻击

[返回 Session 6B](index.md) · [MICRO 2024 主页](../index.md)
