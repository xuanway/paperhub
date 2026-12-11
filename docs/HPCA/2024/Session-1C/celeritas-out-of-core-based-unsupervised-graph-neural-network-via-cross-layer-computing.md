---
title: "Celeritas: Out-of-Core Based Unsupervised Graph Neural Network via Cross-Layer Computing"
description: "HPCA 2024 · GNN"
tags:
  - "HPCA2024"
  - "GNN"
---

# Celeritas: Out-of-Core Based Unsupervised Graph Neural Network via Cross-Layer Computing

**作者：** Yi Li（University of Texas at Dallas）；Tsun-Yu Yang, Ming-Chang Yang（The Chinese University of Hong Kong）；Zhaoyan Shen（Shandong University）；Bingzhe Li（University of Texas at Dallas）

**会议：** HPCA 2024，pp. 91–107；[DOI](https://doi.org/10.1109/HPCA57654.2024.00018)

---

## 中文标题

Celeritas：基于跨层计算的核外无监督图神经网络

## 英文摘要

Graph neural networks (GNN) one of the most popular neural network models, are extensively applied in graph-related fields, including drug discovery, recommendation systems, etc. Unsupervised graph learning as one type of GNN plays a crucial role in various graph-related missions like node classification and edge prediction. However, with the increasing size of real-world graph datasets, processing such massive graphs in host memory becomes impractical, and GNN training demands a substantial storage volume to accommodate the vast amount of graph data. Consequently, GNN training results in significant I/O migration between the host and storage. Although state-of-the-art frameworks have made strides in mitigating I/O overhead by considering embedding locality, their GNN frameworks still suffer from long training times.

In this paper, we propose a fully out-of-core framework, called Celeritas, which speeds up the unsupervised GNN training on a single machine by co-designing the GNN algorithm and storage systems. First, based on the theoretical analysis, we propose a new partial combination operation to enable the embedding updates across GNN layers. This cross-layer computing achieves future computation for the embedding stored in memory to save data migration. Second, due to the dependency between embedding and edges, we consider their data locality together. Based on the cross-layer computing property, we propose a new loading order to fully utilize the data stored in the main memory to save I/O. Finally, a new sampling scheme called two-level sampling is proposed associated with a new partition algorithm to further reduce data migration and computation overhead while maintaining similar training accuracy. The real system experiments indicate that the proposed Celeritas can reduce the total training time of different GNN models from 44.76% to 73.85% compared to state-of-art schemes for different graph datasets.

## 中文摘要

图神经网络（GNN）是最流行的神经网络模型之一，广泛应用于药物发现、推荐系统等与图相关的领域。作为 GNN 的一种类型，无监督图学习在节点分类、边预测等各类图任务中起着关键作用。然而，随着真实图数据集规模不断增大，在主机内存中处理如此海量的图已不现实，而 GNN 训练又需要大量存储空间来容纳庞大的图数据。因此，GNN 训练会在主机与存储之间产生可观的 I/O 迁移。尽管当前最先进的框架通过考虑嵌入（embedding）局部性在降低 I/O 开销方面取得进展，其 GNN 框架仍存在训练时间过长的问题。

本文提出一个完全核外（out-of-core）的框架 Celeritas，通过协同设计 GNN 算法与存储系统，加速单机上的无监督 GNN 训练。首先，基于理论分析，我们提出一种新的部分合并（partial combination）操作，使嵌入更新能够跨 GNN 层进行。这种跨层计算为存储在内存中的嵌入提前完成后续计算，从而减少数据迁移。其次，由于嵌入与边之间存在依赖关系，我们将两者的数据局部性一并考虑。基于跨层计算的特性，我们提出一种新的加载顺序，以充分利用主存中已有的数据来节省 I/O。最后，我们提出一种称为两级采样（two-level sampling）的新采样方案，并配合新的分区算法，在保持相近训练精度的同时进一步减少数据迁移与计算开销。真实系统实验表明，对于不同的图数据集，Celeritas 相比当前最先进方案可将不同 GNN 模型的总训练时间缩短 44.76% 至 73.85%。

## 英文关键词

graph neural network; unsupervised learning; out-of-core computing; cross-layer computing; SSD

## 中文关键词

图神经网络；无监督学习；核外计算；跨层计算；固态硬盘

[返回 Session 1C](index.md) · [HPCA 2024 主页](../index.md)
