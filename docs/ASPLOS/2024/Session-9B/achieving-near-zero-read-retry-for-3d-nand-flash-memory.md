---
title: "Achieving Near-Zero Read Retry for 3D NAND Flash Memory"
description: "ASPLOS 2024 · Session 9B · 实现 3D NAND 闪存的近零读重试"
tags:
  - "ASPLOS2024"
  - "read retry"
  - "3D NAND flash memory"
  - "read retry table"
---

# Achieving Near-Zero Read Retry for 3D NAND Flash Memory

**中文标题：** 实现 3D NAND 闪存的近零读重试

**所属 Session：** [Session 9B](index.md) · [ASPLOS 2024](../index.md)

**作者：** Min Ye, Qiao Li, Yina Lv, Jie Zhang, Tianyu Ren, Daniel Wen, Tei-Wei Kuo, Chun Jason Xue

**来源：** ASPLOS 2024 第 2 卷，pp. 55–70；[DOI](https://doi.org/10.1145/3620665.3640372)

## 英文摘要

As the flash-based storage devices age with program/erase (P/E) cycles, they require an increasing number of read retries for error correction, which in turn deteriorates their read performance. The design of read-retry methods is critical to flash read performance. Current flash chips embed predefined read retry tables (RRT) for retry, but these tables fail to consider the read granularity and error behaviors. We characterize different types of real flash chips, based on which we further develop models for the correlation among the optimal read offsets of read voltages required for reading each page. By leveraging characterization observations and the models, we propose a methodology to generate a tailored RRT for each flash model. We introduce a dynamic read retry procedure to pick up proper read voltages from the table, followed by a proximity-search method for fine-tuning the read offsets. Experiments on real flash chips show that the proposed methodology can achieve near-zero retries. It reduces the average number of read retries to below 0.003 for data with high retention time at 8K P/E cycles, whereas the state-of-the-art approaches incur over 3 read retries on average once the flash is aged to 3K P/E cycles.

## 中文摘要

随着基于闪存的存储设备随编程/擦除（P/E）周期而老化，它们需要越来越多的读重试来进行错误纠正，这反过来又会恶化其读性能。读重试方法的设计对闪存读性能至关重要。当前的闪存芯片内嵌了预定义的读重试表（RRT）用于重试，但这些表未能考虑读粒度和错误行为。我们对不同类型的真实闪存芯片进行了表征，并据此进一步建立了读取每一页所需读电压的最优读偏移之间相关性的模型。通过利用表征观察结果和这些模型，我们提出一种为每种闪存型号生成定制 RRT 的方法。我们引入一个动态读重试过程，从表中挑选合适的读电压，随后采用邻近搜索方法对读偏移进行微调。在真实闪存芯片上的实验表明，所提出的方法可以实现近零重试。对于在 8K P/E 周期下具有高保持时间的数据，它将平均读重试次数降至 0.003 以下，而最先进的方法一旦闪存老化到 3K P/E 周期，平均就会产生超过 3 次读重试。

## 英文关键词

read retry ; 3D NAND flash memory ; read retry table ; read offset ; error correction

## 中文关键词

读重试；3D NAND 闪存；读重试表；读偏移；错误纠正

[返回 Session 9B](index.md) · [ASPLOS 2024 主页](../index.md)