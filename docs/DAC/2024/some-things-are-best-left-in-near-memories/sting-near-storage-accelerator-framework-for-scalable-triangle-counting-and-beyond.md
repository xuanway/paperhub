---
title: "STING: Near-storage accelerator framework for scalable triangle counting and beyond"
description: "DAC 2024 · Some Things are Best Left In/Near Memories · STING：面向可扩展三角形计数及更广泛应用的近存储加速器框架"
tags:
  - "DAC2024"
  - "FPGA"
  - "Near-storage acceleration"
  - "Triangle counting"
---

# STING: Near-storage accelerator framework for scalable triangle counting and beyond

**中文标题：** STING：面向可扩展三角形计数及更广泛应用的近存储加速器框架

**所属 Session：** [Some Things are Best Left In/Near Memories](index.md) · [DAC 2024](../index.md)

**作者：** Seongyoung Kang, Sang-Woo Jun

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a171；[DOI](https://doi.org/10.1145/3649329)

## 英文摘要

One of the most critical limitations to scalable graph mining is memory capacity, as graphs of interest continue to grow while the rate of DRAM scaling diminishes. While high-performance NVMe storage is cheap and dense enough to better support larger graphs, the relative performance limitations of secondary storage force a cost-performance trade-off. We present STING, which uses an asynchronous callback function to provide a general interface to in-storage graphs while allowing transparent near-storage acceleration. Using triangle counting, we show with transparent filtering and sorting acceleration, STING can improve state-of-the-art by 3x for cost and power efficiency.

## 中文摘要

可扩展图挖掘面临的最关键限制之一是内存容量，因为感兴趣的图规模持续增长，而 DRAM 的微缩速度却在放缓。虽然高性能 NVMe 存储价格低廉且密度足够高，能够更好地支撑更大规模的图，但二级存储相对较低的读写性能迫使人们在成本与性能之间做出权衡。我们提出了 STING，它利用异步回调函数为存储内（in-storage）图提供通用接口，同时允许透明的近存储加速。以三角形计数为例，我们展示了借助透明的过滤与排序加速，STING 能够将最先进工作在成本与功耗效率上提升 3 倍。

## 英文关键词

FPGA ; Near-storage acceleration ; Triangle counting ; Graph mining ; NVMe storage

## 中文关键词

FPGA；近存储加速；三角形计数；图挖掘；NVMe 存储

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
