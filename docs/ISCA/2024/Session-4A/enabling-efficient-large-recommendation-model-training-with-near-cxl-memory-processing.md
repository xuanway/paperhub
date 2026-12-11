---
title: "Enabling Efficient Large Recommendation Model Training with Near CXL Memory Processing"
description: "ISCA 2024 · Session 4A · 借助近 CXL 内存处理实现高效的大规模推荐模型训练"
tags:
  - "ISCA2024"
  - "Recommendation Models"
  - "CXL"
  - "Near-Data Processing"
---

# Enabling Efficient Large Recommendation Model Training with Near CXL Memory Processing

**中文标题：** 借助近 CXL 内存处理实现高效的大规模推荐模型训练

**所属 Session：** [Session 4A](index.md) · [ISCA 2024](../index.md)

**作者：** Haifeng Liu, Long Zheng, Yu Huang, Jingyi Zhou, Chaoqiang Liu, Runze Wang, Xiaofei Liaot, Hai Jinf, Jingling Xue

**来源：** ISCA 2024，pp. 382–395；[DOI](https://doi.org/10.1109/ISCA59077.2024.00036)

## 英文摘要

Personalized recommendation systems have become one of the most important Internet services nowadays. A critical challenge of training and deploying the recommendation models is their high memory capacity and bandwidth demands, with the embedding layers occupying hundreds of GBs to TBs of storage. The advent of memory disaggregation technology and Compute Express Link (CXL) provides a promising solution for memory capacity scaling. However, relocating memory-intensive embedding layers to CXL memory incurs noticeable performance degradation due to its limited transmission bandwidth, which is significantly lower than the host memory bandwidth. To address this, we introduce ReCXL, a CXL memory disaggregation system that utilizes near-memory processing for scalable, efficient recommendation model training. ReCXL features a unified, hardware-efficient NMP architecture that processes the entire embedding training within CXL memory, minimizing data transfers over the bandwidth-limited CXL and enhancing internal bandwidth. To further improve the performance, ReCXL incorporates software-hardware co-optimizations, including sophisticated dependency-free prefetching and fine-grained update scheduling, to maximize hardware utilization. Evaluation results show that ReCXL outperforms the CPU-GPU baseline and the na¨ıve CXL memory by 7.1× ∼10.6× (9.4× on average) and 12.7× ∼31.3× (22.6× on average), respectively.

## 中文摘要

个性化推荐系统如今已成为最重要的互联网服务之一。训练与部署推荐模型的一项关键挑战在于其极高的内存容量与带宽需求，其中嵌入（embedding）层占据了数百 GB 至数 TB 的存储。内存解耦技术与计算快速链路（Compute Express Link，CXL）的出现为内存容量扩展提供了有前景的解决方案。然而，由于 CXL 的传输带宽有限、显著低于主机内存带宽，将内存密集的嵌入层迁移到 CXL 内存会带来明显的性能下降。为解决这一问题，我们提出 ReCXL，一个利用近存处理（near-memory processing）实现可扩展、高效推荐模型训练的 CXL 内存解耦系统。ReCXL 具有统一且硬件高效的 NMP 架构，可在 CXL 内存内完成整个嵌入训练，从而最小化经由带宽受限的 CXL 的数据传输并提升内部带宽。为进一步提升性能，ReCXL 引入了软硬件协同优化，包括精巧的无依赖预取（dependency-free prefetching）与细粒度更新调度，以最大化硬件利用率。评估结果表明，ReCXL 分别比 CPU-GPU 基线高 7.1×～10.6×（平均 9.4×），比朴素的 CXL 内存方案高 12.7×～31.3×（平均 22.6×）。

## 英文关键词

（原文未给出关键词）

## 中文关键词

个性化推荐系统；嵌入层训练；内存解耦；CXL 内存；近存处理

[返回 Session 4A](index.md) · [ISCA 2024 主页](../index.md)
