---
title: "DS-GL: Advancing Graph Learning via Harnessing Nature's Power within Scalable Dynamical Systems"
description: "ISCA 2024 · Session 1B · DS-GL：在可扩展动力系统中驾驭自然之力以推进图学习"
tags:
  - "ISCA2024"
  - "Dynamical System"
  - "Graph Learning"
  - "Nature-Powered Computing"
---

# DS-GL: Advancing Graph Learning via Harnessing Nature's Power within Scalable Dynamical Systems

**中文标题：** DS-GL：在可扩展动力系统中驾驭自然之力以推进图学习

**所属 Session：** [Session 1B](index.md) · [ISCA 2024](../index.md)

**作者：** Ruibing Song, Chunshu Wu, Chuan Liu, Ang Li, Michael Huang, Tony Tong Geng

**来源：** ISCA 2024，pp. 45–57；[DOI](https://doi.org/10.1109/ISCA59077.2024.00014)

## 英文摘要

With the rapid digitization of the world, an increasing number of real-world applications are turning to non-Euclidean data, modeled as graphs. Due to their intrinsic high complexity and irregularity, learning from graph data demands tremendous computational power. Recently, CMOS-compatible Ising machines, i.e., dynamical systems fabricated with CMOS technologies, have emerged as a new approach that harnesses the inherent power of nature within dynamical systems to efficiently resolve binary optimization problems and have been adopted for traditional graph computation, such as max-cut. However, when performing complex Graph Learning (GL) tasks, Ising machines face significant hurdles: (i) they are binary and thus ill-suited for real-valued problems; (ii) their expensive all-to-all coupling network that guarantees generality for optimization problems poses daunting scalability concerns. To address these challenges, this paper proposes a nature-powered graph learning framework dubbed DS-GL, which is the first effort to transform the process of solving graph learning problems into the natural annealing process within a parameterized dynamical system embodied as a CMOS chip. To tackle the two major hurdles, DS-GL first augments the Ising machine architecture to modify the self-reaction term of its Hamiltonian function from linear to quadratic, effectively serving as an energy regulator. This adjustment maintains the system's original physical interpretation while enabling it to process continuous, real-valued data. Second, to address the scaling issue, DS-GL further upgrades the real-valued dense Ising machine by decomposing it into a mesh-based multi-PE dynamical system that supports efficient distributed spatial-temporal co-annealing across different PEs through sparse interconnects. By exploiting the inherent sparsity and community structures in real-world graphs, DS-GL is able to map complex graph learning tasks onto the scalable dynamical system while maintaining high accuracy. Evaluations with four diverse GL applications across seven real-world datasets, including traffic flow and COVID-19 prediction, show that DS-GL can deliver from 103× to 105× speedups over Graph Neural Networks on GPUs while operating at a power 2 orders of magnitude lower than GPUs, with 5% −30% accuracy enhancement.

## 中文摘要

随着世界快速数字化，越来越多的真实应用开始转向以图建模的非欧几里得（non-Euclidean）数据。由于图数据内在的高度复杂性与不规则性，从图数据中学习需要巨大的算力。近来，与 CMOS 工艺兼容的伊辛机（Ising machine），即用 CMOS 技术制造的动力系统（dynamical system），作为一种新途径崭露头角：它利用动力系统内在的自然之力来高效求解二值优化（binary optimization）问题，并已被用于最大割（max-cut）等传统图计算。然而，在执行复杂的图学习（Graph Learning，GL）任务时，伊辛机面临重大障碍：（i）它们是二值的，因而难以适用于实值问题；（ii）为保证优化问题的通用性而采用的全互连（all-to-all）耦合网络代价高昂，带来令人望而生畏的可扩展性问题。为应对这些挑战，本文提出一种名为 DS-GL 的自然驱动图学习框架，这是首次将求解图学习问题的过程转化为参数化动力系统内自然退火过程的努力，该系统以 CMOS 芯片的形式实现。为攻克上述两大障碍，DS-GL 首先扩展伊辛机架构，将其哈密顿函数的自反作用项（self-reaction term）由一次改为二次，从而有效地充当能量调节器。这一调整在保持系统原有物理解释的同时，使其能够处理连续的实值数据。其次，为解决可扩展性问题，DS-GL 进一步把实值稠密伊辛机升级为基于网格的多 PE 动力系统，通过稀疏互连在不同 PE 之间支持高效的分布式时空协同退火（co-annealing）。借助真实图中国有的稀疏性与社区结构，DS-GL 能够将复杂的图学习任务映射到该可扩展动力系统上，同时保持高准确率。在七个真实数据集（包括交通流量与 COVID-19 预测）上针对四种不同 GL 应用的评估表明，DS-GL 相比 GPU 上的图神经网络（GNN）可实现 10³× 至 10⁵× 的加速，同时运行功耗比 GPU 低两个数量级，准确率提升 5%–30%。

## 英文关键词

Dynamical System; Graph Learning; Nature-Powered Computing

## 中文关键词

动力系统；图学习；自然驱动的计算

[返回 Session 1B](index.md) · [ISCA 2024 主页](../index.md)
