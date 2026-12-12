---
title: "FinerDedup: Sifting Fingerprints for Efficient Data Deduplication on Mobile Devices"
description: "DAC 2024 · Modeling, Software, and Architecture Just Got Smarter · FinerDedup：筛选指纹以实现移动设备上的高效数据去重"
tags:
  - "DAC2024"
  - "data deduplication"
  - "fingerprint screening"
  - "random forest"
---

# FinerDedup: Sifting Fingerprints for Efficient Data Deduplication on Mobile Devices

**中文标题：** FinerDedup：筛选指纹以实现移动设备上的高效数据去重

**所属 Session：** [Modeling, Software, and Architecture Just Got Smarter](index.md) · [DAC 2024](../index.md)

**作者：** Xianzhang Chen, Xingjie Zhou, Wei Li, Xi Yu, Duo Liu, Yujuan Tan, Ao Ren

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a185；[DOI](https://doi.org/10.1145/3649329.3657307)

## 英文摘要

Data deduplication is promised to extend the lifetime and capacity of storage on mobile devices. However, existing data deduplication works show high memory consumption and indexing costs for maintaining a fingerprint for each data block, especially when the duplicate ratio of data blocks on mobile systems is about 10% to 30%. In this paper, we propose a novel approach called FinerDedup to optimize the memory costs and retrieval efficiency of data deduplication. FinerDedup drastically reduces the number of fingerprints by screening out the duplicate data blocks via random forest and Bloom filter. We implement FinerDedup on real mobile devices with Android 10 and evaluate it with real workloads. Extensive experimental results show that FinerDedup can reduce 85% of fingerprints and 20% of I/O latency over the widely-used DmDedup.

## 中文摘要

数据去重有望延长移动设备上存储的寿命并扩展其容量。然而，现有数据去重工作为每个数据块维护一个指纹，带来较高的内存消耗和索引开销，尤其当移动系统中数据块的重复率约为 10% 到 30% 时更为突出。本文提出一种名为 FinerDedup 的新方法，以优化数据去重的内存开销和检索效率。FinerDedup 通过随机森林和 Bloom 过滤器筛选出重复数据块，从而大幅减少指纹数量。我们在运行 Android 10 的真实移动设备上实现了 FinerDedup，并用真实工作负载对其进行评估。大量实验结果表明，与广泛使用的 DmDedup 相比，FinerDedup 能够减少 85% 的指纹和 20% 的 I/O 延迟。

## 英文关键词

data deduplication ; fingerprint screening ; random forest ; Bloom filter ; mobile device storage

## 中文关键词

数据去重；指纹筛选；随机森林；Bloom 过滤器；移动设备存储

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
