---
title: "GMT: GPU Orchestrated Memory Tiering for the Big Data Era"
description: "ASPLOS 2024 · Session 8B · GMT：面向大数据时代的 GPU 编排内存分层"
tags:
  - "ASPLOS2024"
  - "memory tiering"
  - "GPU memory"
  - "SSD"
---

# GMT: GPU Orchestrated Memory Tiering for the Big Data Era

**中文标题：** GMT：面向大数据时代的 GPU 编排内存分层

**所属 Session：** [Session 8B](index.md) · [ASPLOS 2024](../index.md)

**作者：** Chia-Hao Chang, Jihoon Han, Anand Sivasubramaniam, Vikram Sharma Mailthody, Zaid Qureshi, Wen-Mei Hwu

**来源：** ASPLOS 2024 第 3 卷，pp. 464–478；[DOI](https://doi.org/10.1145/3620666.3651353)

## 英文摘要

As the demand for processing larger datasets increases, GPUs need to reach deeper into their (memory) hierarchy to directly access capacities that only storage systems (SSDs) can hold. However, the state-of-the-art mechanisms to reach storage either employ software stacks running on the host CPUs as intermediaries (e.g. Dragon, HMM), which has been noted to perform poorly and not able to meet the throughput needs of GPU cores, or directly access SSDs through NVMe queues (BaM) which does not benefit from lower latencies that may be possible by having the host memory as an intermediate tier. This paper presents the design and implementation of GPU Memory Tiering (GMT) by implementing a GPU-orchestrated 3-tier hierarchy comprising GPU memory, host memory and SSDs, where the GPU orchestrates most of the transfers that are bandwidth/latency sensitive. Additionally, it is important to not blindly transfer pages from the GPU memory to host memory upon an eviction, and GMT employs a reuse-prediction based practical insertion policy to perform discretionary page placement/bypass. An implementation and evaluation on an actual platform demonstrates that GMT performs 50% better than the state-of-the-art 2-tier strategy (BaM) and over 350% better than the state-of-the-art 3-tier strategy that is orchestrated by host CPUs (HMM), over a number of GPU applications with diverse memory access characteristics.

## 中文摘要

随着处理更大数据集的需求增长，GPU 需要更深入地涉及其（内存）层次结构，以直接访问只有存储系统（SSD）才能提供的容量。然而，达到存储的最先进机制要么采用在主机 CPU 上运行的软件栈作为中介（例如 Dragon、HMM），这已被指出性能不佳且无法满足 GPU 核心的吞吐需求；要么通过 NVMe 队列直接访问 SSD（BaM），后者无法受益于以主机内存作为中间层可能带来的更低延迟。本文提出 GPU Memory Tiering（GMT）的设计与实现，它实现了由 GPU 编排的三层层次结构，由 GPU 内存、主机内存和 SSD 组成，其中 GPU 编排大多数对带宽/延迟敏感的传输。此外，重要的是不要在逐出时盲目地把页面从 GPU 内存传输到主机内存，GMT 采用基于复用预测的实用插入策略来执行自主的页面放置/旁路。在实际平台上的实现与评估表明，在多种具有不同内存访问特征的 GPU 应用上，GMT 相比最先进的二层策略（BaM）性能好 50%，相比由主机 CPU 编排的最先进三层策略（HMM）性能好 350% 以上。

## 英文关键词

memory tiering ; GPU memory ; SSD ; page placement ; reuse prediction

## 中文关键词

内存分层；GPU 内存；SSD；页面放置；复用预测

[返回 Session 8B](index.md) · [ASPLOS 2024 主页](../index.md)