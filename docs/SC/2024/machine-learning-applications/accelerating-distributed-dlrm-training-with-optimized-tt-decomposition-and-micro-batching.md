---
title: "Accelerating Distributed DLRM Training with Optimized TT Decomposition and Micro-Batching"
description: "SC 2024 · Machine Learning Applications · 利用优化的 TT 分解与微批处理加速分布式 DLRM 训练"
tags:
  - "SC2024"
  - "Accelerators"
  - "Applications and Application Frameworks"
  - "Artificial Intelligence/Machine Learning"
---

# Accelerating Distributed DLRM Training with Optimized TT Decomposition and Micro-Batching

**中文标题：** 利用优化的 TT 分解与微批处理加速分布式 DLRM 训练

**所属 Session：** [Machine Learning Applications](index.md) · [SC 2024](../index.md)

**作者：** Weihu Wang, Yaqi Xia, Donglin Yang, Xiaobo Zhou, Dazhao Cheng

**来源：** SC 2024，pp. 776–790；[DOI](https://doi.org/10.1109/SC41406.2024.00055)

## 英文摘要

Deep Learning Recommendation Models (DLRMs) are pivotal in various sectors, yet they are hindered by the high memory demands of embedding tables and the significant communication overhead in distributed training environments. Traditional approaches, like Tensor-Train (TT) decomposition, although effective for compressing these tables, introduce substantial computational burdens. Furthermore, existing frameworks for distributed training are inadequate due to the excessive data exchange requirements. This paper proposes EcoRec, an advanced library designed to expedite the training of DLRMs through a synergistic integration of TT decomposition technology and distributed training. EcoRec introduces a novel computation pattern that eliminates redundancy in TT operations, alongside an efficient multiplication pathway, significantly reducing computational time. Additionally, it provides a unique micro-batching technique with sorted indices to decrease memory demands without additional computational costs. EcoRec also features a novel pipeline training system for embedding layers, ensuring balanced data distribution and enhanced communication efficiency. EcoRec, built on PyTorch and CUDA, has been evaluated on a 32 GPU cluster. The results show EcoRec significantly outperforms the existing EL-Rec system, achieving up to a 3.1× speedup and a 38.5% reduction in memory requirements. EcoRec marks a notable advancement in high-performance DLRM training.

## 中文摘要

深度学习推荐模型（DLRM）在各行业中至关重要，但其受制于嵌入表的高内存需求以及分布式训练环境中巨大的通信开销。诸如张量列（TT）分解的传统方法虽然能够有效压缩这些表，却引入了沉重的计算负担。此外，现有分布式训练框架因数据交换需求过大而显得不足。本文提出 EcoRec，一个通过协同整合 TT 分解技术与分布式训练来加速 DLRM 训练的高级库。EcoRec 引入一种消除 TT 操作冗余的新型计算模式，并配合高效的乘法通路，显著缩短计算时间。此外，它提供一种带排序索引的独特微批处理技术，在不增加计算成本的前提下降低内存需求。EcoRec 还具备一种面向嵌入层的新型流水线训练系统，确保数据分布均衡并提升通信效率。EcoRec 构建于 PyTorch 与 CUDA 之上，并在 32 GPU 集群上进行了评估。结果表明，EcoRec 显著优于现有的 EL-Rec 系统，最高取得 3.1× 的加速和 38.5% 的内存需求降低。EcoRec 标志着高性能 DLRM 训练的一项重要进展。

## 中文关键词

深度学习推荐模型；张量列分解；分布式训练；微批处理；嵌入表压缩

[返回 Machine Learning Applications](index.md) · [SC 2024 主页](../index.md)
