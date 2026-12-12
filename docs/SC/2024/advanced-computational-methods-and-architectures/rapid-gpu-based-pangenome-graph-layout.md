---
title: "Rapid GPU-Based Pangenome Graph Layout"
description: "SC 2024 · Advanced Computational Methods and Architectures · 基于 GPU 的快速泛基因组图布局"
tags:
  - "SC2024"
  - "Accelerators"
  - "Applications and Application Frameworks"
  - "Graph Algorithms"
---

# Rapid GPU-Based Pangenome Graph Layout

**中文标题：** 基于 GPU 的快速泛基因组图布局

**所属 Session：** [Advanced Computational Methods and Architectures](index.md) · [SC 2024](../index.md)

**作者：** Jiajie Li, Jan-Niklas Schmelzle, Yixiao Du, Simon Heumos, Andrea Guarracino, Giulia Guidi, Pjotr Prins, Erik Garrison, Zhiru Zhang

**来源：** SC 2024，pp. 418–436；[DOI](https://doi.org/10.1109/SC41406.2024.00035)

## 英文摘要

Computational Pangenomics is an emerging field that studies genetic variation using a graph structure encompassing multiple genomes. Visualizing pangenome graphs is vital for understanding genome diversity. Yet, handling large graphs can be challenging due to the high computational demands of the graph layout process. In this work, we conduct a thorough performance characterization of a state-of-the-art pangenome graph layout algorithm, revealing significant data-level parallelism, which makes GPUs a promising option for compute acceleration. However, irregular data access and the algorithm’s memory-bound nature present significant hurdles. To overcome these challenges, we develop a solution implementing three key optimizations: a cache-friendly data layout, coalesced random states, and warp merging. Additionally, we propose a quantitative metric for scalable evaluation of pangenome layout quality. Evaluated on 24 human whole-chromosome pangenomes, our GPU-based solution achieves a 57.3x speedup over the state-ofthe-art multithreaded CPU baseline without layout quality loss, reducing execution time from hours to minutes.

## 中文摘要

计算泛基因组学是一个新兴领域，它利用涵盖多个基因组的图结构来研究遗传变异。可视化泛基因组图对于理解基因组多样性至关重要。然而，由于图布局过程的高计算需求，处理大型图可能颇具挑战。在本工作中，我们对一种最先进的泛基因组图布局算法进行了全面的性能刻画，揭示了显著的数据级并行性，这使得 GPU 成为计算加速的有前景选择。然而，不规则的数据访问以及算法受内存限制的特性构成了重大障碍。为克服这些挑战，我们开发了一个实现三项关键优化的方案：缓存友好的数据布局、合并的随机状态以及 warp 合并。此外，我们提出了一个用于可扩展评估泛基因组布局质量的定量指标。在 24 个人类全染色体泛基因组上评估，我们基于 GPU 的解决方案相比最先进的多线程 CPU 基线实现了 57.3× 加速，且无布局质量损失，将执行时间从数小时缩短到数分钟。

## 英文关键词

Pangenomics, Bioinformatics, Graph layout, GPU acceleration

## 中文关键词

泛基因组学；生物信息学；图布局；GPU 加速

[返回 Advanced Computational Methods and Architectures](index.md) · [SC 2024 主页](../index.md)
