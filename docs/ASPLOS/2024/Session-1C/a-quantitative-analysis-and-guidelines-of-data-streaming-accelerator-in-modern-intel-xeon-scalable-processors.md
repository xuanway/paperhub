---
title: "A Quantitative Analysis and Guidelines of Data Streaming Accelerator in Modern Intel Xeon Scalable Processors"
description: "ASPLOS 2024 · Session 1C · 现代 Intel Xeon 可扩展处理器中数据流加速器的量化分析与编程指南"
tags:
  - "ASPLOS2024"
  - "Data streaming accelerator (DSA)"
  - "accelerator"
  - "measurement"
---

# A Quantitative Analysis and Guidelines of Data Streaming Accelerator in Modern Intel Xeon Scalable Processors

**中文标题：** 现代 Intel Xeon 可扩展处理器中数据流加速器的量化分析与编程指南

**所属 Session：** [Session 1C](index.md) · [ASPLOS 2024](../index.md)

**作者：** Reese Kuper, Ipoom Jeong, Yifan Yuan, Ren Wang, Narayan Ranganathan, Nikhil Rao, Jiayu Hu, Sanjay Kumar, Philip Lantz, Nam Sung Kim

**来源：** ASPLOS 2024 第 2 卷，pp. 37–54；[DOI](https://doi.org/10.1145/3620665.3640401)

## 英文摘要

As semiconductor power density is no longer constant with the technology process scaling down, we need different solutions if we are to continue scaling application performance. To this end, modern CPUs are integrating capable data accelerators on the chip, aiming to improve performance and efficiency for a wide range of applications and usages. One such accelerator is the Intel® Data Streaming Accelerator (DSA) introduced since Intel® 4th Generation Xeon® Scalable CPUs (Sapphire Rapids). DSA targets data movement operations in memory that are common sources of overhead in datacenter workloads and infrastructure. In addition, it supports a wider range of operations on streaming data, such as CRC32 calculations, computation of deltas between data buffers, and data integrity field (DIF) operations. This paper aims to introduce the latest features supported by DSA, dive deep into its versatility, and analyze its throughput benefits through a comprehensive evaluation with both microbenchmarks and real use cases. Along with the analysis of its characteristics and the rich software ecosystem of DSA, we summarize several insights and guidelines for the programmer to make the most out of DSA, and use an in-depth case study of DPDK Vhost to demonstrate how these guidelines benefit a real application.

## 中文摘要

由于半导体功耗密度不再随着工艺制程缩小而保持恒定，若要继续提升应用性能，我们需要不同的解决方案。为此，现代 CPU 正在芯片上集成能力强大的数据加速器，旨在为广泛的应用和用途提升性能与效率。其中一个加速器是 Intel® Data Streaming Accelerator（DSA），自 Intel® 第 4 代 Xeon® 可扩展 CPU（Sapphire Rapids）起引入。DSA 面向内存中的数据移动操作，这些操作是数据中心工作负载与基础设施中常见的开销来源。此外，它还支持对流式数据进行更广泛的操作，例如 CRC32 计算、数据缓冲区之间差值的计算以及数据完整性字段（DIF）操作。本文旨在介绍 DSA 所支持的最新特性，深入探讨其通用性，并通过微基准测试与真实用例的全面评估来分析其吞吐收益。结合对其特性以及 DSA 丰富软件生态的分析，我们总结出若干洞见与指南，帮助程序员充分利用 DSA，并通过 DPDK Vhost 的深入案例研究展示这些指南如何使真实应用受益。

## 英文关键词

Data streaming accelerator (DSA) ; accelerator ; measurement

## 中文关键词

数据流加速器（DSA）；加速器；测量

[返回 Session 1C](index.md) · [ASPLOS 2024 主页](../index.md)