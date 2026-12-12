---
title: "Leanor: A Learning-Based Accelerator for Efficient Approximate Nearest Neighbor Search via Reduced Memory Access"
description: "DAC 2024 · AI Paradigms beyond Deep Neural Networks · Leanor：一种通过减少内存访问实现高效近似最近邻搜索的基于学习的加速器"
tags:
  - "DAC2024"
  - "Approximate Nearest Neighbor Search"
  - "Product Quantization"
  - "Learned Index"
---

# Leanor: A Learning-Based Accelerator for Efficient Approximate Nearest Neighbor Search via Reduced Memory Access

**中文标题：** Leanor：一种通过减少内存访问实现高效近似最近邻搜索的基于学习的加速器

**所属 Session：** [AI Paradigms beyond Deep Neural Networks](index.md) · [DAC 2024](../index.md)

**作者：** Yi Wang, Huan Liu, Jianan Yuan, Jiaxian Chen, Tianyu Wang, Chenlin Ma, Rui Mao

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a61；[DOI](https://doi.org/10.1145/3649329.3657357)

## 英文摘要

Approximate Nearest Neighbor Search (ANNS) is a classical problem in data science. ANNS is both computationally-intensive and memory-intensive. As a typical implementation of ANNS, Inverted File with Product Quantization (IVFPQ) has the properties of high precision and rapid processing. However, the traversal of nonnearest neighbor vectors in IVFPQ leads to redundant memory accesses. This significantly impacts retrieval efficiency. A promising approach involves the utilization of learned indexes, leveraging insights from data distribution to optimize search efficiency. Existing learned indexes are primarily customized for low-dimensional data. How to tackle ANNS in high-dimensional vectors is a challenging issue. This paper introduces Leanor, a learned-index-based accelerator for the filtering of non-nearest neighbor vectors within the IVFPQ framework. Leanor minimizes redundant memory access, thereby enhancing retrieval efficiency. Leanor incorporates a dimension reduction component, mapping vectors to one-dimensional keys and organizing them in a specific order. Subsequently, the learned index leverages this ordered representation for rapid predictions. To enhance result accuracy, we conduct a thorough analysis of model errors and introduce a specialized index structure named Learned Index Forest (LIF). The experimental results show that, compared to representative approaches, Leanor can effectively filter out non-neighboring vectors within IVFPQ, leading to a substantial enhancement in retrieval efficiency.

## 中文摘要

近似最近邻搜索（Approximate Nearest Neighbor Search，ANNS）是数据科学中的经典问题。ANNS 既是计算密集型的，也是内存密集型的。作为 ANNS 的一种典型实现，带乘积量化的倒排文件（Inverted File with Product Quantization，IVFPQ）具有高精度与快速处理的特点。然而，IVFPQ 中对非最近邻向量的遍历导致了冗余的内存访问，这显著影响了检索效率。一种有前景的方法是利用学习型索引（learned indexes），借助数据分布中的洞见来优化搜索效率。现有的学习型索引主要针对低维数据定制。如何在高维向量中处理 ANNS 是一个具有挑战性的问题。本文介绍 Leanor，一种基于学习型索引的加速器，用于在 IVFPQ 框架内过滤非最近邻向量。Leanor 将冗余内存访问最小化，从而提升检索效率。Leanor 包含一个降维组件，将向量映射为一维键（keys），并按特定顺序组织它们。随后，学习型索引利用这种有序表示进行快速预测。为提升结果精度，我们对模型误差进行了深入分析，并引入一种专门的索引结构，称为学习型索引森林（Learned Index Forest，LIF）。实验结果表明，相较代表性方法，Leanor 能够有效过滤 IVFPQ 内的非近邻向量，从而显著提升检索效率。

## 英文关键词

Approximate Nearest Neighbor Search ; Product Quantization ; Learned Index ; Memory Access Reduction ; Retrieval Efficiency

## 中文关键词

近似最近邻搜索；乘积量化；学习型索引；内存访问削减；检索效率

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
