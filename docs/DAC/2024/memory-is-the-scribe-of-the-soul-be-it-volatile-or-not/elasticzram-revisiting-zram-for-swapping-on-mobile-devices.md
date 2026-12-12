---
title: "ElasticZRAM: Revisiting ZRAM for Swapping on Mobile Devices"
description: "DAC 2024 · "Memory Is the Scribe of the Soul" Be It Volatile or Not · ElasticZRAM：面向移动设备交换的 ZRAM 再探索"
tags:
  - "DAC2024"
  - "ZRAM"
  - "Memory Swapping"
  - "Mobile Devices"
---

# ElasticZRAM: Revisiting ZRAM for Swapping on Mobile Devices

**中文标题：** ElasticZRAM：面向移动设备交换的 ZRAM 再探索

**所属 Session：** ["Memory Is the Scribe of the Soul" Be It Volatile or Not](index.md) · [DAC 2024](../index.md)

**作者：** Wentong Li, Dingcui Yu, Yunpeng Song, Longfei Luo, Liang Shi

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a201；[DOI](https://doi.org/10.1145/3649329.3655943)

## 英文摘要

Modern mobile devices adopt two-level memory swapping consisting of ZRAM and storage devices to relieve memory pressure. In the swap subsystem, ZRAM can improve application responsiveness and reduce write traffic to storage devices while consuming physical memory and additional CPU cycles. To better utilize ZRAM and improve system performance, we propose ElasticZRAM, an elastic ZRAM to redesign the traditional memory swapping with full awareness of the characteristics of applications and NAND flashbased storage devices on mobile devices. Experimental results on Google Pixel 6 demonstrate that ElasticZRAM improves application response time by up to 24.8% with negligible overhead compared with state-of-the-arts.

## 中文摘要

现代移动设备采用由 ZRAM 与存储设备构成的两级内存交换，以缓解内存压力。在交换子系统中，ZRAM 可提升应用响应速度并减少写入存储设备的数据流量，但会消耗物理内存与额外的 CPU 周期。为更好地利用 ZRAM 并提升系统性能，我们提出 ElasticZRAM，一种弹性 ZRAM，在充分感知移动设备上应用特性与基于 NAND 闪存的存储设备特性的前提下，重新设计传统内存交换机制。在 Google Pixel 6 上的实验结果表明，与最先进方案相比，ElasticZRAM 将应用响应时间最多提升 24.8%，且开销可忽略不计。

## 英文关键词

ZRAM ; Memory Swapping ; Mobile Devices ; Application Response Time ; NAND Flash Storage

## 中文关键词

ZRAM；内存交换；移动设备；应用响应时间；NAND 闪存存储

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
