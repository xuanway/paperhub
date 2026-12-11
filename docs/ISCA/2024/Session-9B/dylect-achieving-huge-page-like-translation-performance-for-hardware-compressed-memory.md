---
title: "DyLeCT: Achieving Huge-page-like Translation Performance for Hardware-compressed Memory"
description: "ISCA 2024 · Session 9B · DyLeCT：为硬件压缩内存实现类大页的地址转换性能"
tags:
  - "ISCA2024"
  - "memory"
  - "hardware memory compression"
  - "address translation"
---

# DyLeCT: Achieving Huge-page-like Translation Performance for Hardware-compressed Memory

**中文标题：** DyLeCT：为硬件压缩内存实现类大页的地址转换性能

**所属 Session：** [Session 9B](index.md) · [ISCA 2024](../index.md)

**作者：** Gagandeep Panwar, Muhammad Laghari, Esha Choukse, Xun Jian

**来源：** ISCA 2024，pp. 1129–1143；[DOI](https://doi.org/10.1109/ISCA59077.2024.00085)

## 英文摘要

To expand effective memory capacity, hardware memory compression transparently compresses and packs memory values more densely together in DRAM. This requires introducing a new layer of hardware-managed address translation in the memory controller (MC). However, for large and irregular workloads that already suffer from frequent virtual address translation misses in the TLB, adding an additional layer of address translation can double the translation misses (e.g., by adding a new miss in the MC per TLB miss). While TLB misses can be drastically reduced by using huge pages, no prior work has explored huge-page-like translation reach for hardware memory compression. While compressing and moving an entire huge page worth of data at a time can lead to huge-page-like address translation, moving a huge page worth of data together can consume an exorbitant amount of memory bandwidth. This paper explores how to achieve huge-page-like translation performance in this new address translation layer, while keeping compression at the page (instead of huge page) granularity. We propose dynamically shortening the translation entries of hot pages to only a few bits per entry by migrating hot pages to the limited number of DRAM locations whose addresses can be encoded using a few bits; colder pages still use the bigger fulllength translations so that colder pages can be placed anywhere in memory to fully utilize all the space in memory. Each short translation is tiny (e.g., 2 bits); as such, a 128KB translation cache filled mostly with short translations can achieve similar (e.g., 2GB) total translation reach as a TLB filled entirely with huge page entries. Evaluations show our idea – Dynamic Length Compressed-Memory Translations (DyLeCT) – improves average performance by 10.25% over the prior art.

## 中文摘要

为扩展有效内存容量，硬件内存压缩会透明地压缩内存值并将其更密集地打包在一起存放于 DRAM 中。这需要在内存控制器（MC）中引入一层新的由硬件管理的地址转换。然而，对于那些本就因 TLB 中频繁发生虚拟地址转换缺失而受苦的大型非规则负载，再增加一层地址转换会使转换缺失数量翻倍（例如，每次 TLB 缺失都会额外在 MC 中产生一次新缺失）。虽然使用大页可以大幅减少 TLB 缺失，但尚无先前工作探索过硬件内存压缩中的类大页转换覆盖范围。虽然一次压缩并搬移一个完整大页数据量的数据可以实现类大页的地址转换，但一次性搬移一个大页的数据会消耗极其惊人的内存带宽。本文探索如何在保持压缩粒度为页（而非大页）的前提下，在这一新的地址转换层中实现类大页的转换性能。我们提出将热页的转换表项动态缩短为每项仅几个比特：把热页迁移到数量有限的、其地址可用几个比特编码的 DRAM 位置；较冷的页仍使用较大的完整长度转换表项，以便冷页可以放置在内存中的任意位置，从而充分利用内存中的全部空间。每个短转换表项都很小（例如 2 比特）；因此，一个主要由短转换表项填充的 128KB 转换缓存可以达到与完全由大页表项填充的 TLB 相近（例如 2GB）的总转换覆盖范围。评估表明，我们的思路——动态长度压缩内存转换（Dynamic Length Compressed-Memory Translations，DyLeCT）——相较先前工作将平均性能提升了 10.25%。

## 英文关键词

memory; hardware memory compression; address translation; memory subsystem; DRAM; compression

## 中文关键词

内存；硬件内存压缩；地址转换；内存子系统；DRAM；压缩

[返回 Session 9B](index.md) · [ISCA 2024 主页](../index.md)
