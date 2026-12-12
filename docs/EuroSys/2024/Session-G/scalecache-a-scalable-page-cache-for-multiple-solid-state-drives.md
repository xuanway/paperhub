---
title: "ScaleCache: A Scalable Page Cache for Multiple Solid-State Drives"
description: "EuroSys 2024 · Session G · ScaleCache：面向多块固态盘的可扩展页缓存"
tags:
  - "EuroSys2024"
  - "Page cache"
  - "Solid-state drives"
  - "Scalability"
---

# ScaleCache: A Scalable Page Cache for Multiple Solid-State Drives

**中文标题：** ScaleCache：面向多块固态盘的可扩展页缓存

**所属 Session：** [Session G](index.md) · [EuroSys 2024](../index.md)

**作者：** Kiet Tuan Pham, Seokjoo Cho, Sangjin Lee, Lan Anh Nguyen, Hyeongi Yeo（Chung-Ang University）；Ipoom Jeong（University of Illinois Urbana-Champaign）；Sungjin Lee（DGIST）；Nam Sung Kim（University of Illinois Urbana-Champaign）；Yongseok Son（Chung-Ang University）

**来源：** EuroSys 2024，pp. 641–656；[DOI](https://doi.org/10.1145/3627703.3629588)

## 英文摘要

This paper presents a scalable page cache called ScaleCache for improving SSD scalability. Specifically, we first propose a concurrent data structure of page cache based on XArray (ccXArray) to enable access and update the page cache concurrently. Second, we introduce a direct page flush (dflush) which directly flushes pages to storage devices in a parallel and opportunistic manner. We implement ScaleCache with two techniques in the Linux kernel and evaluate it on a 64core machine with eight NVMe SSDs. Our evaluations show that ScaleCache improves the performance of Linux file systems by up to 6.81× and 4.50× compared with the existing scheme and scalable scheme for multiple SSDs, respectively.

## 中文摘要

本文提出一种可扩展的页缓存 ScaleCache，用于提升 SSD 的可扩展性。具体而言，我们首先提出一种基于 XArray 的页缓存并发数据结构（ccXArray），以支持并发地访问和更新页缓存。其次，我们引入直接页刷写（dflush），以并行且机会主义的方式将页直接刷写到存储设备。我们在 Linux 内核中用这两种技术实现了 ScaleCache，并在配备八块 NVMe SSD 的 64 核机器上对其进行评估。评估表明，与针对多块 SSD 的现有方案和可扩展方案相比，ScaleCache 分别将 Linux 文件系统的性能最高提升 6.81× 和 4.50×。

## 英文关键词

Page cache; Solid-state drives; Scalability; Concurrency; Parallelism

## 中文关键词

页缓存；固态硬盘；可扩展性；并发；并行性

## 代码与研究制品

- 代码仓库：[https://github.com/syslab-cau/ScaleCache](https://github.com/syslab-cau/ScaleCache)

以上入口来自论文正文或 Artifact 附录。

[返回 Session G](index.md) · [EuroSys 2024 主页](../index.md)
