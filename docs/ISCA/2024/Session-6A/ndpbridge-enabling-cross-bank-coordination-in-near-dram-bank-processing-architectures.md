---
title: "NDPBridge: Enabling Cross-Bank Coordination in Near-DRAM-Bank Processing Architectures"
description: "ISCA 2024 · Session 6A · NDPBridge：在近 DRAM Bank 处理架构中实现跨 Bank 协同"
tags:
  - "ISCA2024"
  - "near-data processing"
  - "processing-in-memory"
  - "DRAM"
---

# NDPBridge: Enabling Cross-Bank Coordination in Near-DRAM-Bank Processing Architectures

**中文标题：** NDPBridge：在近 DRAM Bank 处理架构中实现跨 Bank 协同

**所属 Session：** [Session 6A](index.md) · [ISCA 2024](../index.md)

**作者：** Boyu Tian, Yiwei Li, Li Jiang, Shuangyu Cai, Mingyu Gao

**来源：** ISCA 2024，pp. 628–643；[DOI](https://doi.org/10.1109/ISCA59077.2024.00052)

## 英文摘要

Various near-data processing (NDP) designs have been proposed to alleviate the memory wall challenge for data-intensive applications. Among them, near-DRAM-bank NDP architectures, by incorporating logic near each DRAM bank, promise the highest efficiency and have already been commercially available now. However, due to physical isolation, fast and direct cross-bank communication is impossible in these architectures, limiting their usage to only simple parallel patterns. Applications may also suffer from severe load imbalance if each bank contains data with diverse computation loads. We thus propose NDPBridge, with novel hardware-software co-design to enable cross-bank communication and dynamic load balancing for near-bank NDP systems. We introduce hardware bridges along the DRAM hierarchy to coordinate message transfers among banks. The hardware changes are constrained and do not disrupt the existing DDR links and protocols. We further enable hierarchical and data-transfer-aware load balancing, built upon the above hardware communication path and a task-based programming model. The data transfer overheads are minimized with several novel optimizations to hide latency, avoid congestion, and reduce traffic. Our evaluation shows that NDPBridge significantly outperforms existing NDP designs by 2.23× to 2.98× on average.

## 中文摘要

为缓解数据密集型应用所面临的存储墙（memory wall）挑战，研究者们已提出多种近数据处理（near-data processing, NDP）设计。其中，近 DRAM Bank 的 NDP 架构通过在每个 DRAM bank 附近集成逻辑电路（logic），有望获得最高的效率，并且目前已经实现商用。然而，由于物理隔离（physical isolation），这类架构无法进行快速、直接的跨 bank 通信，从而使其应用仅限于简单的并行模式（parallel patterns）。如果各个 bank 所包含的数据具有差异很大的计算负载，应用还可能遭遇严重的负载不均衡（load imbalance）。因此我们提出 NDPBridge，通过新颖的软硬件协同设计（hardware-software co-design），为近 bank 的 NDP 系统实现跨 bank 通信与动态负载均衡。我们沿 DRAM 层次结构（hierarchy）引入硬件桥（hardware bridges），以协调各 bank 之间的消息传输。这些硬件改动是受控的，并且不会破坏现有的 DDR 链路与协议（links and protocols）。我们进一步在上述硬件通信路径与基于任务的编程模型（task-based programming model）之上，实现了分层次的、感知数据传输的负载均衡。通过若干新颖的优化来隐藏延迟、避免拥塞（congestion）并减少通信流量，数据传输开销被降至最低。我们的评估表明，NDPBridge 相较现有的 NDP 设计平均取得 2.23× 到 2.98× 的显著性能领先。

## 英文关键词

near-data processing; processing-in-memory; DRAM; communication; load balance

## 中文关键词

近数据处理；存内计算；DRAM；通信；负载均衡

[返回 Session 6A](index.md) · [ISCA 2024 主页](../index.md)
