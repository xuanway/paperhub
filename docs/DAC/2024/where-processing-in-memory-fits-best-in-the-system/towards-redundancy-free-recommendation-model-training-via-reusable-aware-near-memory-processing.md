---
title: "Towards Redundancy-Free Recommendation Model Training via Reusable-aware Near-Memory Processing"
description: "DAC 2024 · Where Processing-in-Memory Fits Best in the System · 基于可复用感知近内存处理的无冗余推荐模型训练"
tags:
  - "DAC2024"
  - "near-memory processing (NMP)"
  - "embedding layer"
  - "recommendation model training"
---

# Towards Redundancy-Free Recommendation Model Training via Reusable-aware Near-Memory Processing

**中文标题：** 基于可复用感知近内存处理的无冗余推荐模型训练

**所属 Session：** [Where Processing-in-Memory Fits Best in the System](index.md) · [DAC 2024](../index.md)

**作者：** Haifeng Liu, Long Zheng, Yu Huang, Haoyan Huang, Xiaofei Liao, Jin Hai

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a255；[DOI](https://doi.org/10.1145/3649329.3656511)

## 英文摘要

The memory-intensive embedding layer in recommendation model continues to be the performance bottleneck. While prior works have attempted to improve the embedding layer performance by exploiting the data locality to cache the frequently accessed embedding vectors and their partial sums. However, these solutions rely on the static cache, which is inapplicable in the embedding training scenario where the embedding vectors are updated frequently. To this end, this paper proposes ReFree, a redundancy-free near-memory processing (NMP) solution for recommendation model training. Specifically, ReFree identifies the reusable data in real-time for both embedding layer forward and backward stages and leverages a lightweight NMP architecture to enable redundancyfree near-memory acceleration of the entire embedding training process. Evaluation results on real-world datasets show that ReFree outperforms the state-of-the-art solutions by 10.9× and reduces 5.3× energy consumption on average.

## 中文摘要

推荐模型中内存密集型的嵌入（embedding）层一直是性能瓶颈。尽管先前的工作尝试利用数据局部性来缓存频繁访问的嵌入向量及其部分和，从而提升嵌入层性能，但这些方案依赖于静态缓存，而嵌入训练场景中嵌入向量会被频繁更新，因此并不适用。为此，本文提出了 ReFree，一种面向推荐模型训练的无冗余近内存处理（near-memory processing，NMP）方案。具体而言，ReFree 实时识别嵌入层前向与反向阶段中的可复用数据，并利用轻量级 NMP 架构，实现整个嵌入训练过程的无冗余近内存加速。在真实数据集上的评估结果表明，ReFree 平均以 10.9× 的优势超越最先进的方案，并将能耗降低 5.3×。

## 英文关键词

near-memory processing (NMP) ; embedding layer ; recommendation model training ; data reuse ; redundancy elimination

## 中文关键词

近内存处理（NMP）；嵌入层；推荐模型训练；数据复用；冗余消除

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
