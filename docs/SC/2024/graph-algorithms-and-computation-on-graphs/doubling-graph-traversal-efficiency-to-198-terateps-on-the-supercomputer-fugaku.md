---
title: "Doubling Graph Traversal Efficiency to 198 TeraTEPS on the Supercomputer Fugaku"
description: "SC 2024 · Graph Algorithms and Computation on Graphs · 在超级计算机 Fugaku 上将图遍历效率提升一倍至 198 TeraTEPS"
tags:
  - "SC2024"
  - "Accelerators"
  - "Algorithms"
  - "Data Movement and Memory"
---

# Doubling Graph Traversal Efficiency to 198 TeraTEPS on the Supercomputer Fugaku

**中文标题：** 在超级计算机 Fugaku 上将图遍历效率提升一倍至 198 TeraTEPS

**所属 Session：** [Graph Algorithms and Computation on Graphs](index.md) · [SC 2024](../index.md)

**作者：** Junya Arai, Masahiro Nakao, Yuto Inoue, Kanto Teranishi, Koji Ueno, Keiichiro Yamamura, Mitsuhisa Sato, Katsuki Fujisawa

**来源：** SC 2024，pp. 1616–1629；[DOI](https://doi.org/10.1109/SC41406.2024.00107)

## 英文摘要

Breadth-first search (BFS) is a fundamental building block of various high-performance computing applications beyond graph analysis and also known as a benchmark problem in the Graph500 list. The increasing volume of global data demands efficient distributed BFS, which, however, is hindered by the high communication costs of exchanging vertex data between compute nodes. To address this challenge, this paper introduces four techniques: (i) forest pruning, which reduces the number of vertices by eliminating those unnecessary for the search; (ii) group reordering and (iii) multilevel bitmap compression, which decrease the memory footprint of graph data, thereby enabling fewer nodes to manage larger graphs; and (iv) adaptive parameter tuning, which quickly optimizes the hyperparameters of the BFS algorithm. In the evaluation using 152,064 nodes of the supercomputer Fugaku, our implementation achieved 198 tera-traversed edges per second, doubling the performance reported in the latest Graph500-related study on Fugaku.

## 中文摘要

广度优先搜索（BFS）是图分析之外众多高性能计算应用的基础构件，同时也是 Graph500 榜单中的基准问题。全球数据量的不断增长要求高效的分布式 BFS，然而在计算节点之间交换顶点数据的高通信开销阻碍了这一点。为应对这一挑战，本文提出四项技术：（i）森林剪枝，通过消除对搜索不必要的顶点来减少顶点数量；（ii）组重排序和（iii）多级位图压缩，二者降低图数据的内存占用，从而使更少的节点能够管理更大的图；（iv）自适应参数调优，可快速优化 BFS 算法的超参数。在使用超级计算机 Fugaku 的 152,064 个节点进行的评测中，我们的实现达到了每秒 198 万亿条遍历边，将 Fugaku 上最新的 Graph500 相关研究报告的性能提升了一倍。

## 英文关键词

breadth-first search, graph, algorithm, parallel computing, Fugaku, Graph500

## 中文关键词

广度优先搜索；图；算法；并行计算；Fugaku；Graph500

[返回 Graph Algorithms and Computation on Graphs](index.md) · [SC 2024 主页](../index.md)
