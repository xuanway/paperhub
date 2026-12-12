---
title: "Moirae: Generating High-Performance Composite Stencil Programs with Global Optimizations"
description: "SC 2024 · Compiler Analysis and Code Generation · Moirae：生成具有全局优化的高性能复合模板程序"
tags:
  - "SC2024"
  - "Accelerators"
  - "Compilers"
  - "Embedded and/or Reconfigurable Systems"
---

# Moirae: Generating High-Performance Composite Stencil Programs with Global Optimizations

**中文标题：** Moirae：生成具有全局优化的高性能复合模板程序

**所属 Session：** [Compiler Analysis and Code Generation](index.md) · [SC 2024](../index.md)

**作者：** Xiaoyan Liu, Xinyu Yang, Kejie Ma, Shanghao Liu, Kaige Zhang, Hailong Yang, Yi Liu, Zhongzhi Luan, Depei Qian

**来源：** SC 2024，pp. 277–291；[DOI](https://doi.org/10.1109/SC41406.2024.00026)

## 英文摘要

Stencil computation is one of the most universal computation motifs in scientific applications such as weather prediction. Due to the complexity of scientific simulation, the stencil computation can contain a set of complex stencil operations that form a directed acyclic graph (referred to composite stencil). Unfortunately, most existing stencil optimizations and compilers only focus on intra-stencil operation, and cannot fully explore the performance improvement potential of composite stencils in nowadays applications. To this end, we propose Moirae, a framework that explores a novel optimization space and generates high-performance code for composite stencils. We first propose a lightweight cost model with a fine-grained analysis of memory access behavior to predict the performance. Based on the cost model, we propose an evolutionary search method to find a high-performance optimization, leveraging a search space pruning method with stencil domain knowledge. Experimental results show that Moirae can outperform the state-of-the-art composite stencil compilers.

## 中文摘要

模板计算是天气预报等科学应用中最普遍的计算模式之一。由于科学模拟的复杂性，模板计算可能包含一组复杂的模板操作，这些操作构成一个有向无环图（称为复合模板）。遗憾的是，大多数现有的模板优化和编译器只关注单个模板操作内部，无法充分挖掘当今应用中复合模板的性能提升潜力。为此，我们提出 Moirae，该框架探索了一种新的优化空间，并为复合模板生成高性能代码。我们首先提出一个轻量级代价模型，通过对内存访问行为的细粒度分析来预测性能。基于该代价模型，我们提出一种进化搜索方法来寻找高性能优化方案，并借助结合模板领域知识的搜索空间剪枝方法。实验结果表明，Moirae 的性能优于最先进的复合模板编译器。

## 中文关键词

模板计算；复合模板；编译器优化；代价模型；进化搜索

[返回 Compiler Analysis and Code Generation](index.md) · [SC 2024 主页](../index.md)
