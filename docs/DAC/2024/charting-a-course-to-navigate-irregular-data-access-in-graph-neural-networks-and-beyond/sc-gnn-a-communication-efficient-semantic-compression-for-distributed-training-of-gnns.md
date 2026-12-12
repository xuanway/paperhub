---
title: "SC-GNN: A Communication-Efficient Semantic Compression for Distributed Training of GNNs"
description: "DAC 2024 · Charting a Course to Navigate Irregular Data Access in Graph Neural Networks and Beyond! · SC-GNN：面向 GNN 分布式训练的通信高效语义压缩"
tags:
  - "DAC2024"
  - "Graph"
  - "distributed training"
  - "graph neural network"
---

# SC-GNN: A Communication-Efficient Semantic Compression for Distributed Training of GNNs

**中文标题：** SC-GNN：面向 GNN 分布式训练的通信高效语义压缩

**所属 Session：** [Charting a Course to Navigate Irregular Data Access in Graph Neural Networks and Beyond!](index.md) · [DAC 2024](../index.md)

**作者：** Jihe Wang, Ying Wu, Danghui Wang

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a168；[DOI](https://doi.org/10.1145/3649329.3657383)

## 英文摘要

Training big graph neural networks (GNNs) in distributed systems is quite time-consuming mainly because of the ubiquitous aggregate operations that involve a large amount of cross-partition communication for collecting embeddings/gradients during the forward and backward propagation. To reduce the volume of the communication, some recent approaches focused on decaying each of connections via sampling, quantifying, or delaying until satisfactory trade-off are obtained between volume and accuracy. However, when applied to popular GNNs, those approaches are found to be bounded by a common volume/accuracy Pareto frontier which shows that the decaying for individual connection cannot further accelerate the aggregate of training. In this work, SC-GNN, a semantic compression of the crosspartition communication, is proposed to concentrate a group of connections as a high-level semantics and transmit to a target partition. Since carrying the overall intent of a group, the semantics can keep transferring the interactions, i.e., embeddings/gradients, between a pair of remote partitions until GNN models converge. In addition, a connection-pattern based differential optimization is proposed to further prune those weak connections, while guaranteeing the training accuracy. The results show that, for multi-field datasets, the compression rate of SC-GNN is 40.8 × higher than SOTA methods and the epoch time is reduced to 31.8% on average.

## 中文摘要

在分布式系统中训练大规模图神经网络（GNN）相当耗时，主要原因是无处不在的聚合操作在前向与反向传播期间会涉及大量跨分区通信以收集嵌入/梯度。为降低通信量，近期一些方法着眼于通过采样、量化或延迟来衰减每一连接，直至在通信量与精度之间取得令人满意的折中。然而，当应用于流行的 GNN 时，这些方法被发现受制于一条共同的通信量/精度帕累托前沿，这表明对单个连接进行衰减无法进一步加速训练的聚合过程。在本工作中，我们提出 SC-GNN，一种对跨分区通信的语义压缩方法，它将一组连接集中为高层语义并传输至目标分区。由于携带了一个组的整体意图，该语义能够在 GNN 模型收敛之前持续传递一对远程分区之间的交互，即嵌入/梯度。此外，我们提出一种基于连接模式的差分优化，以在保证训练精度的同时进一步剪除那些弱连接。结果表明，对于多字段数据集，SC-GNN 的压缩率比 SOTA 方法高 40.8×，且 epoch 时间平均降至 31.8%。

## 英文关键词

Graph ; distributed training ; graph neural network ; communication compression ; semantic compression

## 中文关键词

图；分布式训练；图神经网络；通信压缩；语义压缩

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
