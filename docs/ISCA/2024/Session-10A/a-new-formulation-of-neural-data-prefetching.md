---
title: "A New Formulation of Neural Data Prefetching"
description: "ISCA 2024 · Session 10A · 神经数据预取的新形式化表述"
tags:
  - "ISCA2024"
  - "Data Prefetching"
  - "Irregular Temporal Prefetching"
  - "Neural Networks"
---

# A New Formulation of Neural Data Prefetching

**中文标题：** 神经数据预取的新形式化表述

**所属 Session：** [Session 10A](index.md) · [ISCA 2024](../index.md)

**作者：** Quang Duong, Akanksha Jain, Calvin Lin

**来源：** ISCA 2024，pp. 1173–1187；[DOI](https://doi.org/10.1109/ISCA59077.2024.00088)

## 英文摘要

Temporal data prefetchers have the potential to produce significant performance gains by prefetching irregular data streams. Recent work has introduced a neural model for temporal prefetching that outperforms practical table-based temporal prefetchers, but the large storage and latency costs, along with the inability to generalize to memory addresses outside of the training dataset, prevent such a neural network from seeing any practical use in hardware. In this paper, we reformulate the temporal prefetching prediction problem so that neural solutions to it are more amenable for hardware deployment. Our key insight is that while temporal prefetchers typically assume that each address can be followed by any possible successor, there are empirically only a few successors for each address. Utilizing this insight, we introduce a new abstraction of memory addresses, and we show how this abstraction enables the design of a much more efficient neural prefetcher. Our new prefetcher, Twilight, improves upon the previous state-of-the-art neural prefetcher, Voyager, in multiple dimensions: It reduces latency by 988×, shrinks storage by 10.8×, achieves 4% more speed-up on a mix of irregular SPEC 2006, SPEC 2017, and GAP benchmarks, and is capable of predicting new temporal correlations not present in the training data. Twilight outperforms idealized versions of the non-neural temporal prefetchers STMS by 12.2% and Domino by 8.5%. While Twilight is still not practical, T-LITE, a slimmed-down version of Twilight that can prefetch across different program runs, further reduces latency and storage (1421× faster and 142× smaller than Voyager), matches Voyager's performance and outperforms the practical non-neural Triage prefetcher by 5.9%.

## 中文摘要

时序数据预取器（temporal data prefetcher）通过预取不规则数据流，有可能带来显著的性能提升。近期的工作提出了一种用于时序预取的神经网络模型，其性能优于实用的基于表的时序预取器，但巨大的存储与延迟开销，以及无法泛化到训练数据集之外的内存地址，使得这类神经网络无法在硬件中获得任何实际应用。本文重新形式化了时序预取的预测问题，使针对该问题的神经网络解法更适合硬件部署。我们的关键洞察是：尽管时序预取器通常假设每个地址之后可能跟随任意可能的后继地址，但经验上每个地址只有少数几个后继。利用这一洞察，我们引入了内存地址的一种新抽象，并展示了该抽象如何支持设计出效率高得多的神经预取器。我们的新预取器 Twilight 在多个维度上优于此前最先进的神经预取器 Voyager：它将延迟降低 988×，将存储缩小 10.8×，在不规则 SPEC 2006、SPEC 2017 与 GAP 基准的混合负载上取得额外 4% 的加速，并且能够预测训练数据中不存在的新时序相关性。Twilight 分别比理想化的非神经时序预取器 STMS 和 Domino 高出 12.2% 和 8.5%。虽然 Twilight 仍不实用，但 T-LITE——Twilight 的一个精简版本，可跨不同程序运行进行预取——进一步降低了延迟与存储（比 Voyager 快 1421×、小 142×），达到了与 Voyager 相当的性能，并比实用的非神经 Triage 预取器高出 5.9%。

## 英文关键词

Data Prefetching; Irregular Temporal Prefetching; Neural Networks; Caches

## 中文关键词

数据预取；不规则时序预取；神经网络；缓存

[返回 Session 10A](index.md) · [ISCA 2024 主页](../index.md)
