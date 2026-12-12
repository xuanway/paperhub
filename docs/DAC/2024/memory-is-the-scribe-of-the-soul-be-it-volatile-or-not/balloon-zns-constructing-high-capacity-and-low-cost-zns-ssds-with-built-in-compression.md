---
title: "Balloon-ZNS: Constructing High-Capacity and Low-Cost ZNS SSDs with Built-in Compression"
description: "DAC 2024 · "Memory Is the Scribe of the Soul" Be It Volatile or Not · Balloon-ZNS：构建内置压缩的高容量低成本 ZNS SSD"
tags:
  - "DAC2024"
  - "ZNS SSD"
  - "Built-in Compression"
  - "Storage Management"
---

# Balloon-ZNS: Constructing High-Capacity and Low-Cost ZNS SSDs with Built-in Compression

**中文标题：** Balloon-ZNS：构建内置压缩的高容量低成本 ZNS SSD

**所属 Session：** ["Memory Is the Scribe of the Soul" Be It Volatile or Not](index.md) · [DAC 2024](../index.md)

**作者：** Yu Wang, Zibin Sun, You Zhou, Tao Lu, Changsheng Xie, Fei Wu

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a125；[DOI](https://doi.org/10.1145/3649329.3657368)

## 英文摘要

ZNS SSDs are emerging storage devices promising low cost, high performance, and software definability. This paper proposes BalloonZNS that enables transparent compression in ZNS SSDs to enhance cost efficiency. ZNS SSDs, unlike traditional SSDs, require data pages to be stored in logical zones and flash blocks with aligned offsets, conflicting with the management of compressed, variablelength pages. Motivated by a key observation that compressibility locality widely exists in data streams, Balloon-ZNS employs a compressibility-adaptive, slot-aligned storage management scheme to address the intractable conflict. Evaluation with RocksDB shows Balloon-ZNS can reap more than 80% of the compression gain while achieving 7.3% lower to 14.4% higher throughput than a vanilla ZNS SSD, on average, when data compressibility is not poor.

## 中文摘要

ZNS SSD 是新兴的存储设备，有望实现低成本、高性能与软件可定义性。本文提出 Balloon-ZNS，它在 ZNS SSD 中实现透明压缩以提升成本效率。与传统 SSD 不同，ZNS SSD 要求数据页以对齐的偏移量存储在逻辑区与闪存块中，这与对压缩后可变长页的管理相冲突。基于一个关键观察，即数据流中广泛存在可压缩性局部性，Balloon-ZNS 采用可压缩性自适应的槽对齐存储管理方案来解决这一棘手的冲突。使用 RocksDB 的评估表明，当数据可压缩性不太差时，Balloon-ZNS 平均可获取超过 80% 的压缩收益，同时相比原生 ZNS SSD 实现 7.3% 更低至 14.4% 更高的吞吐率。

## 英文关键词

ZNS SSD ; Built-in Compression ; Storage Management ; Compressibility Locality ; Slot-Aligned Pages

## 中文关键词

ZNS SSD；内置压缩；存储管理；可压缩性局部性；槽对齐页

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
