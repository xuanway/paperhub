---
title: "Grafu: Unleashing the Full Potential of Future Value Computation for Out-of-core Synchronous Graph Processing"
description: "ASPLOS 2024 · Session 7C · Grafu：为核外同步图处理充分释放未来值计算的潜力"
tags:
  - "ASPLOS2024"
  - "graph systems"
  - "out-of-core"
  - "future value computation"
---

# Grafu: Unleashing the Full Potential of Future Value Computation for Out-of-core Synchronous Graph Processing

**中文标题：** Grafu：为核外同步图处理充分释放未来值计算的潜力

**所属 Session：** [Session 7C](index.md) · [ASPLOS 2024](../index.md)

**作者：** Tsun-Yu Yang, Cale England, Yi Li, Bingzhe Li, Ming-Chang Yang

**来源：** ASPLOS 2024 第 2 卷，pp. 467–481；[DOI](https://doi.org/10.1145/3620665.3640409)

## 英文摘要

As graphs exponentially grow recently, out-of-core graph systems have been invented to process large-scale graphs by keeping massive data in storage. Among them, many systems process the graphs iteration-by-iteration and provide synchronous semantics that allows easy programmability by forcing the computation dependency of vertex values between iterations. On the other hand, although future value computation is an effective IO optimization for out-of-core graph systems by computing vertex values of future iterations in advance, it is challenging to take full advantage of future value computation while guaranteeing iteration-based dependency. In fact, based on our investigation, even state-of-the-art work along this direction has a wide gap from optimality in IO reduction and further requires substantial overhead in computation as well as extra memory consumption. This paper presents Grafu, an out-of-core graph system unleashing the full potential of future value computation while providing synchronous semantics. For this goal, three main designs are proposed to optimize future value computation from different perspectives. First, we propose a new elevator execution order to significantly increase the number of future-computed vertices for considerable IO reduction. Second, unlike existing work that uses high-cost barriers to ensure dependency under future value computation, we present conditional barrier to alleviate this computational overhead by adaptively removing the barriers while guaranteeing dependency. Third, we introduce a new graph reordering technique, greedy coloring, to reduce the extra memory consumption required for future value computation. Our evaluation of various billion-scale graphs reveals that Grafu significantly outperforms other state-of-the-art systems.

## 中文摘要

随着图规模近年来的指数级增长，核外（out-of-core）图系统应运而生，通过将海量数据保存在存储中来处理大规模图。其中许多系统逐迭代地处理图，并通过强制迭代间顶点值的计算依赖来提供便于编程的同步语义。另一方面，未来值计算通过提前计算未来迭代的顶点值，是核外图系统中一种有效的 IO 优化，但在保证基于迭代的依赖关系的同时充分利用未来值计算颇具挑战性。事实上，根据我们的调研，即使该方向上最先进的工作在 IO 削减方面仍与最优值存在较大差距，并且进一步需要大量的计算开销以及额外的内存消耗。本文提出 Grafu，一个核外图系统，在提供同步语义的同时充分释放未来值计算的潜力。为此，我们提出了三项主要设计，从不同角度优化未来值计算。首先，我们提出一种新的电梯式执行顺序（elevator execution order），显著增加未来计算的顶点数量，从而大幅削减 IO。其次，与现有在未来值计算下使用高开销屏障来保证依赖的工作不同，我们提出条件屏障（conditional barrier），通过自适应地移除屏障同时保证依赖，缓解这一计算开销。第三，我们引入一种新的图重排序技术——贪婪着色（greedy coloring），以减少未来值计算所需的额外内存消耗。我们对各类十亿规模图的评估表明，Grafu 显著优于其他最先进的系统。

## 英文关键词

graph systems ; out-of-core ; future value computation

## 中文关键词

图系统；核外处理；未来值计算

[返回 Session 7C](index.md) · [ASPLOS 2024 主页](../index.md)