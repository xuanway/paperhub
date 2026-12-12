---
title: "Enumeration of Billions of Maximal Bicliques in Bipartite Graphs without Using GPUs"
description: "SC 2024 · Graph Algorithms and Computation on Graphs · 不使用 GPU 在二部图中枚举数十亿个极大双团"
tags:
  - "SC2024"
  - "Accelerators"
  - "Algorithms"
  - "Data Movement and Memory"
---

# Enumeration of Billions of Maximal Bicliques in Bipartite Graphs without Using GPUs

**中文标题：** 不使用 GPU 在二部图中枚举数十亿个极大双团

**所属 Session：** [Graph Algorithms and Computation on Graphs](index.md) · [SC 2024](../index.md)

**作者：** Zhe Pan, Shuibing He, Xu Li, Xuechen Zhang, Yanlong Yin, Rui Wang, Lidan Shou, Mingli Song, Xian-He Sun, Gang Chen

**来源：** SC 2024，pp. 1601–1615；[DOI](https://doi.org/10.1109/SC41406.2024.00106)

## 英文摘要

Maximal biclique enumeration (MBE) is crucial in bipartite graph analysis. Recent studies rely on extensive set intersections on static bipartite graphs to solve the MBE problem. However, the computational subgraphs dynamically change during enumeration, leading to redundant memory accesses and degraded set intersection performance. To overcome this limitation, we propose an AdaMBE algorithm. First, we redesign its core operations using local neighborhood information derived from computational subgraphs to minimize redundant memory accesses. Second, we dynamically create computational subgraphs using bitmaps leveraging its fast bitwise operations to accelerate set intersections. Finally, we integrate them in AdaMBE. Our experimental results show that AdaMBE is 1.6×−49.7× faster than its closest CPU-based competitor and successfully enumerates all 19 billion maximal bicliques on the TVTropes dataset, a large task beyond the capabilities of existing algorithms. Notably, on certain datasets, our parallel version, ParAdaMBE, on CPUs even outperforms GMBE on GPUs by up to 5.07×.

## 中文摘要

极大双团枚举（MBE）在二部图分析中至关重要。近期研究依赖在静态二部图上进行大量集合求交来求解 MBE 问题。然而，计算子图在枚举过程中会动态变化，导致冗余的内存访问并使集合求交性能下降。为克服这一局限，我们提出 AdaMBE 算法。首先，我们利用由计算子图导出的局部邻域信息重新设计其核心操作，以尽量减少冗余内存访问。其次，我们借助位图的快速按位运算动态构建计算子图，以加速集合求交。最后，我们将二者集成到 AdaMBE 中。实验结果表明，AdaMBE 比最接近的基于 CPU 的竞争对手快 1.6×−49.7×，并成功枚举了 TVTropes 数据集上全部 190 亿个极大双团，这一大规模任务超出了现有算法的能力。值得注意的是，在某些数据集上，我们的并行版本 ParAdaMBE 在 CPU 上甚至比 GPU 上的 GMBE 快达 5.07×。

## 英文关键词

Bipartite graph, maximal biclique enumeration, bitmap

## 中文关键词

二部图；极大双团枚举；位图

[返回 Graph Algorithms and Computation on Graphs](index.md) · [SC 2024 主页](../index.md)
