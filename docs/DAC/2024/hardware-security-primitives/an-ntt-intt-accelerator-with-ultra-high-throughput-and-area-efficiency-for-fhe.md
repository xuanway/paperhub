---
title: "An NTT/INTT Accelerator with Ultra-High Throughput and Area Efficiency for FHE"
description: "DAC 2024 · Hardware Security Primitives · 一种面向 FHE 的超高吞吐与面积高效的 NTT/INTT 加速器"
tags:
  - "DAC2024"
  - "FHE"
  - "NTT"
  - "FPGA"
---

# An NTT/INTT Accelerator with Ultra-High Throughput and Area Efficiency for FHE

**中文标题：** 一种面向 FHE 的超高吞吐与面积高效的 NTT/INTT 加速器

**所属 Session：** [Hardware Security Primitives](index.md) · [DAC 2024](../index.md)

**作者：** Zhaojun Lu, Weizong Yu, Peng Xu, Wei Wang, Jiliang Zhang, Dengguo Feng

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a158；[DOI](https://doi.org/10.1145/3649329.3657379)

## 英文摘要

As a core arithmetic operation and security guarantee of Fully Homomorphic Encryption (FHE), Number Theoretic Transform (NTT) of a large degree is the primary source of computational and time overhead. In this paper, we propose a scalable and conflict-free memory mapping algorithm that breaks the memory bound and releases a large amount of on-chip resources. A flexible and no-stall hardware/software pipeline architecture is designed to boost the throughput of NTT/INTT of 𝑁 = 216 to over 48,543 operations per second with area efficiency, which 4× and 10× speed up the FPGA-based (HPCA'23) and GPU-based (HPCA'23) schemes.

## 中文摘要

作为全同态加密（FHE）的核心算术运算与安全性保证，大次数的数论变换（NTT）是计算与时间开销的主要来源。本文提出一种可扩展且无冲突的内存映射算法，它打破了存储瓶颈并释放了大量片上资源。我们设计了一种灵活且无停顿的软硬件流水线架构，以提升 𝑁 = 216 的 NTT/INTT 吞吐，在兼顾面积效率的情况下达到每秒超过 48,543 次运算，相较基于 FPGA（HPCA'23）与基于 GPU（HPCA'23）的方案分别获得 4× 与 10× 的加速。

## 英文关键词

FHE ; NTT ; FPGA ; Throughput ; Area efficiency

## 中文关键词

全同态加密（FHE）；数论变换（NTT）；FPGA；吞吐；面积效率

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
