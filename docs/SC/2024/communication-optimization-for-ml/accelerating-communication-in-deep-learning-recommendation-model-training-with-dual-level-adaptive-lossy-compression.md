---
title: "Accelerating Communication in Deep Learning Recommendation Model Training with Dual-Level Adaptive Lossy Compression"
description: "SC 2024 · Communication Optimization for ML · 利用双层自适应有损压缩加速深度学习推荐模型训练中的通信"
tags:
  - "SC2024"
  - "Artificial Intelligence/Machine Learning"
  - "Distributed Computing"
  - "Heterogeneous Computing"
---

# Accelerating Communication in Deep Learning Recommendation Model Training with Dual-Level Adaptive Lossy Compression

**中文标题：** 利用双层自适应有损压缩加速深度学习推荐模型训练中的通信

**所属 Session：** [Communication Optimization for ML](index.md) · [SC 2024](../index.md)

**作者：** Hao Feng, Boyuan Zhang, Fanjiang Ye, Min Si, Ching-Hsiang Chu, Jiannan Tian, Chunxing Yin, Summer Deng, Yuchen Hao, Pavan Balaji, Tong Geng, Dingwen Tao

**来源：** SC 2024，pp. 1420–1435；[DOI](https://doi.org/10.1109/SC41406.2024.00095)

## 英文摘要

DLRM is a state-of-the-art recommendation system model that has gained widespread adoption across various industry applications. The large size of DLRM models, however, necessitates the use of multiple devices/GPUs for efficient training. A significant bottleneck in this process is the time-consuming all-to-all communication required to collect embedding data from all devices. To mitigate this, we introduce a method that employs error-bounded lossy compression to reduce the communication data size and accelerate DLRM training. We develop a novel error-bounded lossy compression algorithm, informed by an in-depth analysis of embedding data features, to achieve high compression ratios. Moreover, we introduce a dual-level adaptive strategy for error-bound adjustment, spanning both table-wise and iteration-wise aspects, to balance the compression benefits with the potential impacts on accuracy. We further optimize our compressor for PyTorch tensors on GPUs, minimizing compression overhead. Evaluation shows that our method achieves a 1.38× training speedup with a minimal accuracy impact.

## 中文摘要

DLRM 是一种最先进的推荐系统模型，已在各种行业应用中被广泛采用。然而，DLRM 模型的庞大体积要求使用多个设备/GPU 才能高效训练。这一过程中的一个显著瓶颈是从所有设备收集嵌入数据所需的耗时的全对全通信。为缓解这一问题，我们引入了一种方法，采用误差有界的有损压缩来减小通信数据量并加速 DLRM 训练。我们基于对嵌入数据特征的深入分析，开发了一种新颖的误差有界有损压缩算法，以实现高压缩比。此外，我们引入了一种双层自适应策略来调整误差界，涵盖表级和迭代级两个方面，以在压缩收益与对精度的潜在影响之间取得平衡。我们进一步针对 GPU 上的 PyTorch 张量优化了压缩器，将压缩开销降至最低。评估表明，我们的方法在精度影响极小的前提下实现了 1.38× 的训练加速。

## 中文关键词

深度学习推荐模型；有损压缩；全对全通信；误差界；GPU 加速训练

[返回 Communication Optimization for ML](index.md) · [SC 2024 主页](../index.md)
