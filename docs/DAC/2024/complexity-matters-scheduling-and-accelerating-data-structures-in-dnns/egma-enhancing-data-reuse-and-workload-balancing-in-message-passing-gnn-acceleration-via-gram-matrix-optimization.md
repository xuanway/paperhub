---
title: "EGMA: Enhancing Data Reuse and Workload Balancing in Message Passing GNN Acceleration via Gram Matrix Optimization"
description: "DAC 2024 · Complexity Matters: Scheduling and Accelerating Data Structures in DNNs · EGMA：通过 Gram 矩阵优化提升消息传递式 GNN 加速中的数据复用与负载均衡"
tags:
  - "DAC2024"
  - "Graph Neural Networks"
  - "message passing"
  - "Gram matrix"
---

# EGMA: Enhancing Data Reuse and Workload Balancing in Message Passing GNN Acceleration via Gram Matrix Optimization

**中文标题：** EGMA：通过 Gram 矩阵优化提升消息传递式 GNN 加速中的数据复用与负载均衡

**所属 Session：** [Complexity Matters: Scheduling and Accelerating Data Structures in DNNs](index.md) · [DAC 2024](../index.md)

**作者：** Fangzhou Ye, Lingxiang Yin, Amir Ghazizadeh Ahsaei, Hao Zheng

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a304；[DOI](https://doi.org/10.1145/3649329.3655962)

## 英文摘要

Graph Neural Networks (GNNs) have been widely used to handle intricate graph-related problems, in which complex vertex and edge operations are performed in the form of message passing between vertices. Such complex GNN operations are highly dependent on the graph structure and can no longer be characterized as sparse-dense or general matrix multiplications. Consequently, current matrix-based data reuse and workload balancing optimizations have limited applicability to Message Passing-based GNN acceleration. In this paper, we leverage the mathematical insights from Gram Matrix to simultaneously exploit data reuse and workload balancing opportunities for message passing-based GNN accelerations. Upon this insight, we further propose a novel accelerator, named EGMA, that can efficiently facilitate a wide range of GNN models with improved data reuse and workload balance. Consequently, EGMA can achieve performance speedup by 1.57×, 1.72×, and 1.43× and energy reduction by 38.19%, 34.02%, and 24.54% on average compared to Betty, FlowGNN, and ReGNN, respectively.

## 中文摘要

图神经网络（GNN）已被广泛用于处理错综复杂的图相关问题，其中复杂的顶点与边操作以顶点间消息传递的形式执行。此类复杂的 GNN 操作高度依赖图结构，已无法再被刻画为稀疏-稠密矩阵乘法或通用矩阵乘法。因此，当前基于矩阵的数据复用与负载均衡优化对基于消息传递的 GNN 加速适用性有限。本文利用来自 Gram 矩阵的数学洞见，为基于消息传递的 GNN 加速同时挖掘数据复用与负载均衡的机会。基于这一洞见，我们进一步提出一种名为 EGMA 的新颖加速器，能够高效支持广泛的 GNN 模型，并改善数据复用与负载均衡。因此，相比 Betty、FlowGNN 和 ReGNN，EGMA 平均分别取得 1.57×、1.72× 和 1.43× 的性能加速以及 38.19%、34.02% 和 24.54% 的能耗下降。

## 英文关键词

Graph Neural Networks ; message passing ; Gram matrix ; data reuse ; workload balancing

## 中文关键词

图神经网络；消息传递；Gram 矩阵；数据复用；负载均衡

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
