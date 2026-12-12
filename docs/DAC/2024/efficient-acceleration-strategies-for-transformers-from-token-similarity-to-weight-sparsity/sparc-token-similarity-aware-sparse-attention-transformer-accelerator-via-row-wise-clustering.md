---
title: "SpARC: Token Similarity-Aware Sparse Attention Transformer Accelerator via Row-wise Clustering"
description: "DAC 2024 · Efficient Acceleration Strategies for Transformers: From Token Similarity to Weight Sparsity · SpARC：通过行级聚类实现的 token 相似性感知稀疏注意力 Transformer 加速器"
tags:
  - "DAC2024"
  - "sparse attention transformer accelerator"
  - "row-wise clustering"
  - "row-level redundancy"
---

# SpARC: Token Similarity-Aware Sparse Attention Transformer Accelerator via Row-wise Clustering

**中文标题：** SpARC：通过行级聚类实现的 token 相似性感知稀疏注意力 Transformer 加速器

**所属 Session：** [Efficient Acceleration Strategies for Transformers: From Token Similarity to Weight Sparsity](index.md) · [DAC 2024](../index.md)

**作者：** Han Cho, Dongjun Kim, Seungeon Hwang, Jongsun Park

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a181；[DOI](https://doi.org/10.1145/3649329.3655936)

## 英文摘要

Self-attention mechanisms, the key enabler of transformers' remarkable performance, account for a significant portion of the overall transformer computation. Despite its effectiveness, self-attention inherently contains considerable redundancies, making sparse attention an attractive approach. In this paper, we propose SpARC, a sparse attention transformer accelerator that enhances throughput and energy efficiency by reducing the computational complexity of the self-attention mechanism. Our approach exploits inherent row-level redundancies in transformer attention maps to reduce the overall self-attention computation. By employing row-wise clustering, attention scores are calculated only once per cluster to achieve approximate attention without seriously compromising accuracy. To leverage the high parallelism of the proposed clustering approximate attention, we develop a fully pipelined accelerator with a dedicated memory hierarchy. Experimental results demonstrate that SpARC achieves attention map sparsity levels of 85-90% with negligible accuracy loss. SpARC achieves up to 4× core attention speedup and 6× energy efficiency improvement compared to prior sparse attention transformer accelerators.

## 中文摘要

自注意力机制是 Transformer 卓越性能的关键使能因素，在整体 Transformer 计算中占据相当大的比重。尽管其效果显著，自注意力本身含有大量冗余，这使得稀疏注意力成为一种有吸引力的方法。本文提出 SpARC，一种稀疏注意力 Transformer 加速器，通过降低自注意力机制的计算复杂度来提升吞吐量和能效。我们的方法利用 Transformer 注意力映射中固有的行级冗余以减少整体自注意力计算。通过采用行级聚类，每个簇仅计算一次注意力分数，从而在不严重损害精度的前提下实现近似注意力。为利用所提出的聚类近似注意力的高并行性，我们开发了一个具有专用存储层次的全流水线加速器。实验结果表明，SpARC 在精度损失可忽略的情况下实现了 85-90% 的注意力图稀疏度。与先前的稀疏注意力 Transformer 加速器相比，SpARC 最高实现 4× 的核心注意力加速和 6× 的能效提升。

## 英文关键词

sparse attention transformer accelerator ; row-wise clustering ; row-level redundancy ; approximate attention ; attention map sparsity

## 中文关键词

稀疏注意力 Transformer 加速器；行级聚类；行级冗余；近似注意力；注意力图稀疏度

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
