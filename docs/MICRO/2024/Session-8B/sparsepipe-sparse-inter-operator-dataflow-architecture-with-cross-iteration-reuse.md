---
title: "Sparsepipe: Sparse Inter-operator Dataflow Architecture with Cross-Iteration Reuse"
description: "MICRO 2024 · Session 8B · Sparsepipe：具备跨迭代复用的稀疏算子间数据流架构"
tags:
  - "MICRO2024"
  - "Domain-Specific Accelerators"
  - "Graph Processing"
  - "Scientific Computing"
---

# Sparsepipe: Sparse Inter-operator Dataflow Architecture with Cross-Iteration Reuse

**中文标题：** Sparsepipe：具备跨迭代复用的稀疏算子间数据流架构

**所属 Session：** [Session 8B](index.md) · [MICRO 2024](../index.md)

**作者：** Yunan Zhang, Po-An Tsai, Hung-Wei Tseng

**来源：** MICRO 2024，pp. 1201–1216；[DOI](https://doi.org/10.1109/MICRO61859.2024.00090)

## 英文摘要

Sparse Tensor Algebra (STA) applications are limited by data movement and can benefit from better data reuse. Prior research has focused on intra-operator data reuse, such as better dataflow or caching technique for a single STA operation, missing other reuse opportunities at the application level. By expressing STA applications as sparse tensor dataflow graphs, we first identify two unexplored inter-operator data reuse opportunities: 1) producer-consumer reuse and 2) cross-iteration reuse. Producer-consumer reuse combines multiple operations to reduce data movement for intermediate results. Cross-iteration data reuse, a new opportunity identified in this paper, reduces the data movement for the shared sparse data (e.g., graph) across iterations. We then propose Output-stationary-Element-wise-Input-stationary (OEI) dataflow, a novel dataflow to capture both reuse opportunities in STA applications, and Sparsepipe, a sparse dataflow architecture to support the OEI dataflow and maximize data reuse. Evaluation results show that Sparsepipe with OEI dataflow is 19.82×/4.65× faster than CPU/GPU and 1.77× faster than an ideal sparse accelerator that cannot exploit inter-operator reuse.

## 中文摘要

稀疏张量代数（Sparse Tensor Algebra，STA）应用受限于数据移动，可从更好的数据复用中获益。此前研究聚焦于算子内数据复用，例如为单一 STA 运算设计更好的数据流或缓存技术，却忽略了应用层面的其他复用机会。通过把 STA 应用表达为稀疏张量数据流图，我们首先识别出两种尚未被探索的算子间数据复用机会：1）生产者—消费者复用；2）跨迭代复用。生产者—消费者复用将多个运算合并，以减少中间结果的数据移动。跨迭代数据复用是本文识别出的新机会，它减少各次迭代之间对共享稀疏数据（例如图结构）的数据移动。随后我们提出输出驻留—逐元素输入驻留（Output-stationary-Element-wise-Input-stationary，OEI）数据流——一种能同时捕获 STA 应用中两类复用机会的新颖数据流，并提出 Sparsepipe——一个支持 OEI 数据流并最大化数据复用的稀疏数据流架构。评估结果表明，采用 OEI 数据流的 Sparsepipe 相比 CPU/GPU 分别快 19.82×/4.65×，并比无法利用算子间复用的理想稀疏加速器快 1.77×。

## 英文关键词

domain-specific accelerators; graph processing; high-performance and scientific computing

## 中文关键词

领域专用加速器；图处理；高性能与科学计算

[返回 Session 8B](index.md) · [MICRO 2024 主页](../index.md)
