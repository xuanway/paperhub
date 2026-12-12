---
title: "E-Syn: E-Graph Rewriting with Technology-Aware Cost Functions for Logic Synthesis"
description: "DAC 2024 · Advanced Logic Synthesis - Improving Runtime and Quality · E-Syn：面向逻辑综合的带工艺感知代价函数的 E-图重写"
tags:
  - "DAC2024"
  - "E-graph"
  - "technology-aware"
  - "logic synthesis"
---

# E-Syn: E-Graph Rewriting with Technology-Aware Cost Functions for Logic Synthesis

**中文标题：** E-Syn：面向逻辑综合的带工艺感知代价函数的 E-图重写

**所属 Session：** [Advanced Logic Synthesis - Improving Runtime and Quality](index.md) · [DAC 2024](../index.md)

**作者：** Chen Chen, Guangyu Hu, Dongsheng Zuo, Cunxi Yu, Yuzhe Ma, Hongce Zhang

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a124；[DOI](https://doi.org/10.1145/3649329.3656246)

## 英文摘要

Logic synthesis plays a crucial role in the digital design flow. It has a decisive influence on the final Quality of Results (QoR) of the circuit implementations. However, existing multi-level logic optimization algorithms often employ greedy approaches with a series of local optimization steps. Each step breaks the circuit into small pieces (e.g.,k-feasible cuts) and applies incremental changes to individual pieces separately. These local optimization steps could limit the exploration space and may miss opportunities for significant improvements. To address the limitation, this paper proposes using e-graph in logic synthesis. The new workflow, named E-Syn , makes use of the well-established e-graph infrastructure to efficiently perform logic rewriting. It explores a diverse set of equivalent Boolean representations while allowing technology-aware cost functions to better support delay-oriented and area-oriented logic synthesis. Experiments over a wide range of benchmark designs show our proposed logic optimization approach reaches a wider design space compared to the commonly used AIG-based logic synthesis flow. It achieves on average 15.29% delay saving in delay-oriented synthesis and 6.42% area saving for area-oriented synthesis.

## 中文摘要

逻辑综合在数字设计流程中起着至关重要的作用，它对电路实现的最终结果质量（QoR）具有决定性影响。然而，现有多级逻辑优化算法往往采用一系列局部优化步骤的贪心方法。每一步将电路拆分为小块（例如 k 可行的割集），并分别对各个小块施加增量式修改。这些局部优化步骤可能限制探索空间，并可能错失取得显著改进的机会。为解决这一局限，本文提出在逻辑综合中使用 E-图（e-graph）。这个名为 E-Syn 的新工作流利用成熟的 E-图基础设施来高效执行逻辑重写。它探索了多样化的等价布尔表示，同时允许工艺感知的代价函数更好地支持面向延迟和面向面积的逻辑综合。在广泛的基准设计上的实验表明，与常用的基于 AIG 的逻辑综合流程相比，我们提出的逻辑优化方法能够触及更宽广的设计空间。在面向延迟的综合中平均节省 15.29% 的延迟，在面向面积的综合中平均节省 6.42% 的面积。

## 英文关键词

E-graph ; technology-aware ; logic synthesis ; E-graph rewriting ; delay-oriented synthesis

## 中文关键词

E-图；工艺感知；逻辑综合；E-图重写；面向延迟的综合

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
