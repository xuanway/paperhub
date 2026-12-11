---
title: "Native DRAM Cache: Re-architecting DRAM as a Large-Scale Cache for Data Centers"
description: "ISCA 2024 · Session 9B · 原生 DRAM 缓存：将 DRAM 重构为面向数据中心的大规模缓存"
tags:
  - "ISCA2024"
  - "Caching-In-Memory (CIM)"
  - "DRAM Cache"
  - "high-capacity LLC"
---

# Native DRAM Cache: Re-architecting DRAM as a Large-Scale Cache for Data Centers

**中文标题：** 原生 DRAM 缓存：将 DRAM 重构为面向数据中心的大规模缓存

**所属 Session：** [Session 9B](index.md) · [ISCA 2024](../index.md)

**作者：** Yesin Ryu, Yoojin Kim, Giyong Jung, Jung Ho Ahn, Jungrae Kim

**来源：** ISCA 2024，pp. 1144–1156；[DOI](https://doi.org/10.1109/ISCA59077.2024.00086)

## 英文摘要

Contemporary data center CPUs are experiencing an unprecedented surge in core count. This trend necessitates scrutinized Last-Level Cache (LLC) strategies to accommodate increasing capacity demands. While DRAM offers significant capacity, using it as a cache poses challenges related to latency and energy. This paper introduces Native DRAM Cache (NDC), a novel DRAM architecture specifically designed to operate as a cache. NDC features innovative approaches, such as conducting tag matching and way selection within a DRAM subarray and repurposing existing precharge transistors for tag matching. These innovations facilitate Caching-In-Memory (CIM) and enable NDC to serve as a high-capacity LLC with high set-associativity, low-latency, high-throughput, and lowenergy. Our evaluation demonstrates that NDC significantly outperforms state-of-the-art DRAM cache solutions, enhancing performance by 2.8%/52.5%/44.2% (up to 8.4%/140.6%/85.5%) in SPEC/NPB/GAP benchmark suites, respectively.

## 中文摘要

当代数据中心 CPU 正经历核数量的空前激增。这一趋势要求对末级缓存（Last-Level Cache，LLC）策略进行细致审视，以满足不断增长的容量需求。虽然 DRAM 提供了可观的容量，但将其用作缓存会带来延迟和能耗方面的挑战。本文提出原生 DRAM 缓存（Native DRAM Cache，NDC），一种专门设计用作缓存的新颖 DRAM 架构。NDC 采用了若干创新方法，例如在 DRAM 子阵列内部完成标签匹配（tag matching）和路选择（way selection），以及复用已有的预充电晶体管（precharge transistors）来实现标签匹配。这些创新促进了存内缓存（Caching-In-Memory，CIM），并使 NDC 能够作为高容量 LLC 提供高组相联度、低延迟、高吞吐和低能耗。我们的评估表明，NDC 显著优于最先进的 DRAM 缓存方案，在 SPEC/NPB/GAP 基准测试套件中分别将性能提升了 2.8%/52.5%/44.2%（最高达 8.4%/140.6%/85.5%）。

## 英文关键词

Caching-In-Memory (CIM); DRAM Cache; high-capacity LLC

## 中文关键词

存内缓存（CIM）；DRAM 缓存；高容量末级缓存

[返回 Session 9B](index.md) · [ISCA 2024 主页](../index.md)
