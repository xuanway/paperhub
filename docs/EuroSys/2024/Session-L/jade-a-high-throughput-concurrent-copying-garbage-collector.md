---
title: "Jade: A High-throughput Concurrent Copying Garbage Collector"
description: "EuroSys 2024 · Session L · Jade：一种高吞吐的并发复制式垃圾回收器"
tags:
  - "EuroSys2024"
  - "Language Runtime"
  - "Garbage Collection"
---

# Jade: A High-throughput Concurrent Copying Garbage Collector

**中文标题：** Jade：一种高吞吐的并发复制式垃圾回收器

**所属 Session：** [Session L](index.md) · [EuroSys 2024](../index.md)

**作者：** Mingyu Wu（Shanghai Jiao Tong University）；Liang Mao, Yude Lin, Yifeng Jin（Alibaba Group）；Zhe Li, Hongtao Lyu（Shanghai Jiao Tong University）；Jiawei Tang, Xiaowei Lu, Hao Tang, Denghui Dong（Alibaba Group）；Haibo Chen

**来源：** EuroSys 2024，pp. 1160–1174；[DOI](https://doi.org/10.1145/3627703.3650087)

## 英文摘要

Garbage collection (GC) pauses are a notorious issue threatening the latency of applications. To mitigate this problem, state-of-the-art concurrent copying collectors allow GC threads to run simultaneously with application threads (mutators) in nearly all GC phases. However, the design of concurrent copying collectors does not always lead to low application latency. To this end, thiswork studies the behaviors of mainstream concurrent copying collectors in OpenJDK and mainly focuses on long application pauses under heavy workloads. By analyzing the design of those collectors, thiswork uncovers that lengthy pre-reclamation cycles (including GC phases before actual memory release), high GC frequency, and large metadata maintenance overhead are major factors for long pauses. Therefore, thiswork proposes Jade, a concurrent copying collector aiming to achieve both short pauses and high GC efficiency. Compared with existing collectors, Jade provides a group-wise collection mechanism to shorten pre-reclamation cycles while controlling GC frequency. It also embraces a generational heap layout and a single-phase algorithm to maximize young GC's throughput. The evaluation results on representative latency-critical applications show that Jade can reach sub millisecond-level pauses even under heavy workloads and significantly improve applications' peak throughput compared with state-of-the-art concurrent collectors.

## 中文摘要

垃圾回收（GC）停顿是威胁应用延迟的一个恶名昭彰的问题。为缓解该问题，最先进的并发复制式回收器允许 GC 线程在几乎所有的 GC 阶段与应用程序线程（mutator）同时运行。然而，并发复制式回收器的设计并不总能带来应用的低下延迟。为此，本工作研究了 OpenJDK 中主流并发复制式回收器的行为，并主要关注重负载下应用的长停顿。通过分析这些回收器的设计，本工作揭示出：漫长的回收前周期（包括在实际释放内存之前的各个 GC 阶段）、过高的 GC 频率以及庞大的元数据维护开销，是造成长停顿的主要因素。因此，本工作提出 Jade，一种旨在同时实现短停顿与高 GC 效率的并发复制式回收器。与现有回收器相比，Jade 提供了一种分组回收机制，以在控制 GC 频率的同时缩短回收前周期。它还采用分代堆布局与单阶段算法，以最大化年轻代 GC 的吞吐。在具有代表性的延迟敏感型应用上的评估结果表明，即使处于重负载下，Jade 也能达到亚毫秒级的停顿，并且与最先进的并发回收器相比显著提升了应用的峰值吞吐。

## 英文关键词

Language Runtime; Garbage Collection

## 中文关键词

语言运行时；垃圾回收

[返回 Session L](index.md) · [EuroSys 2024 主页](../index.md)
