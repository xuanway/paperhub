---
title: "CoRD: Combining Raid and Delta for Fast Partial Updates in Erasure-Coded Storage Clusters"
description: "SC 2024 · Storage Management · CoRD：结合 RAID 与 Delta 以实现纠删码存储集群中的快速部分更新"
tags:
  - "SC2024"
  - "I/O, Storage, Archive"
---

# CoRD: Combining Raid and Delta for Fast Partial Updates in Erasure-Coded Storage Clusters

**中文标题：** CoRD：结合 RAID 与 Delta 以实现纠删码存储集群中的快速部分更新

**所属 Session：** [Storage Management](index.md) · [SC 2024](../index.md)

**作者：** Hai Zhou, Dan Feng, Yuchong Hu, Wei Wang, Huadong Huang

**来源：** SC 2024，pp. 1711–1724；[DOI](https://doi.org/10.1109/SC41406.2024.00113)

## 英文摘要

A significant drawback of erasure-coding is suffering from the expensive update traffic. The analysis of real-world-production traces shows that partial updates, including partial-block-updates and partial-stripe-updates, are both common. Existing schemes cannot work adequately for partial updates. Raid-based scheme coordinates multiple updated entire blocks to update parity, yet it incurs significant network traffic for partial-block-updates. Delta-based scheme transmits the updated parts and independently updates parity, yet it cannot share computed-delta parts for partial-stripe-updates. We propose CoRD, which optimally combines Raid-based and Delta-based schemes to minimize the update traffic. It exploits the offset address intersections between multiple updated blocks and only transmits the updated parts to coordinate in parity updates. CoRD further address cross-block update scenarios by flipping some dedicated blocks to improve the performance. Comprehensive evaluations verify the effectiveness of CoRD for the latest traces, with the update traffic reduction of 37.02%-87.19% and the performance improvement of 36.54%-231.92% compared to state-of-the-art.

## 中文摘要

纠删码的一个显著缺点是承受昂贵的更新流量。对真实生产环境跟踪的分析表明，部分更新（包括部分块更新和部分条带更新）都很常见。现有方案无法对部分更新充分奏效。基于 RAID 的方案协调多个被更新的完整块来更新校验，但会在部分块更新时产生显著的网络流量。基于 Delta 的方案传输被更新的部分并独立更新校验，但无法在部分条带更新时共享已计算的 delta 部分。我们提出 CoRD，它最优地结合基于 RAID 和基于 Delta 的方案以最小化更新流量。它利用多个被更新块之间的偏移地址交集，仅传输被更新的部分来协调校验更新。CoRD 进一步通过翻转一些专用块来应对跨块更新场景以提升性能。全面的评测验证了 CoRD 对最新跟踪的有效性：相比最先进方案，更新流量减少了 37.02%-87.19%，性能提升了 36.54%-231.92%。

## 英文关键词

erasure coding, storage clusters, partial updates, update traffic

## 中文关键词

纠删码；存储集群；部分更新；更新流量

[返回 Storage Management](index.md) · [SC 2024 主页](../index.md)
