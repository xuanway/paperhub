---
title: "Demystifying a CXL Type-2 Device: A Heterogeneous Cooperative Computing Perspective"
description: "MICRO 2024 · Session 10C · 揭示 CXL Type-2 器件：异构协同计算视角"
tags:
  - "MICRO2024"
  - "Compute Express Link"
  - "Heterogeneous Computing"
---

# Demystifying a CXL Type-2 Device: A Heterogeneous Cooperative Computing Perspective

**中文标题：** 揭示 CXL Type-2 器件：异构协同计算视角

**所属 Session：** [Session 10C](index.md) · [MICRO 2024](../index.md)

**作者：** Houxiang Ji, Srikar Vanavasam, Yang Zhou, Qirong Xia, Jinghan Huang, Yifan Yuan, Ren Wang, Pekon Gupta, Bhushan Chitlur, Ipoom Jeong, Nam Sung Kim

**来源：** MICRO 2024，pp. 1504–1517；[DOI](https://doi.org/10.1109/MICRO61859.2024.00110)

## 英文摘要

CXL is the latest interconnect technology built on PCIe, providing three protocols to facilitate three distinct types of devices, each with unique capabilities. Among these devices, a CXL Type-2 device has become commercially available, followed by CXL Type-3 devices. Therefore, it is timely to understand capabilities and characteristics of the CXL Type-2 device, as well as explore suitable applications. In this work, first, we delve into three key features of a CXL Type-2 device: cache-coherent device accelerator to host memory, device accelerator to device memory, and host CPU to device memory accesses. Second, using microbenchmarks, we comprehensively characterize the latency and bandwidth of these memory accesses with a CXL Type-2 device, and then compare them with those of equivalent memory accesses with comparable devices, such as emulated CXL Type-2, CXL Type-3, and PCIe devices. Lastly, as applications that exploit the unique capabilities of a CXL Type-2 device, we propose two CXL-based Linux memory optimization features: compressed RAM cache for swap (zswap) and memory deduplication (ksm). Our evaluation shows that Redis, when running with traditional CPU-based zswap and ksm, suffers from a tail latency increase of 4.5–10.3× compared to Redis running alone. While PCIe-based zswap and ksm still experience a tail latency increase of up to 8.1×, CXL-based zswap and ksm practically eliminate the tail latency increase with faster and more efficient host-device communication than PCIe-based zswap and ksm.

## 中文摘要

CXL 是构建在 PCIe 之上的最新互连技术，提供三种协议以支撑三类各具独特能力的器件。在这些器件中，CXL Type-2 器件已实现商用，随后是 CXL Type-3 器件。因此，及时理解 CXL Type-2 器件的能力与特性、并探索其适用应用颇有意义。本工作首先深入剖析 CXL Type-2 器件的三项关键特征：缓存一致的器件加速器访问主机内存、器件加速器访问器件内存，以及主机 CPU 访问器件内存。其次，我们借助微基准全面刻画 CXL Type-2 器件上这些访存的时延与带宽，并将其与等价访存在同类器件（例如模拟的 CXL Type-2、CXL Type-3 与 PCIe 器件）上的表现进行比较。最后，作为利用 CXL Type-2 器件独特能力的应用，我们提出两项基于 CXL 的 Linux 内存优化特性：用于交换的压缩内存缓存（zswap）与内存去重（ksm）。我们的评估表明，Redis 在传统基于 CPU 的 zswap 与 ksm 下运行时，相比单独运行 Redis 尾时延增加 4.5–10.3×；而基于 PCIe 的 zswap 与 ksm 仍使尾时延最高增加 8.1×。基于 CXL 的 zswap 与 ksm 借助比 PCIe 方案更快速高效的主机—器件通信，几乎消除了尾时延的增加。

## 英文关键词

compute express link; heterogeneous computing

## 中文关键词

计算快速链路；异构计算

[返回 Session 10C](index.md) · [MICRO 2024 主页](../index.md)
