---
title: "PONO: Power Optimization with Near Optimal SMT-based Sub-circuit Generation"
description: "DAC 2024 · Advanced Logic Synthesis - Improving Runtime and Quality · PONO：基于近最优 SMT 子电路生成的功耗优化"
tags:
  - "DAC2024"
  - "logic synthesis"
  - "SMT problem"
  - "synthesis for low power"
---

# PONO: Power Optimization with Near Optimal SMT-based Sub-circuit Generation

**中文标题：** PONO：基于近最优 SMT 子电路生成的功耗优化

**所属 Session：** [Advanced Logic Synthesis - Improving Runtime and Quality](index.md) · [DAC 2024](../index.md)

**作者：** Sunan Zou, Guojie Luo

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a41；[DOI](https://doi.org/10.1145/3649329.3655904)

## 英文摘要

Generating high-quality sub-circuits for local substitution is an effective optimization technique in logic synthesis. There have been abundant works on generating area- and delay-optimal subcircuits, greatly enhancing the logic optimization quality. However, power-oriented sub-circuit generation is rarely discussed, while optimizing power consumption in this sub-15 nm era is of paramount interest. We propose PONO, an SMT-based near optimal sub-circuit generation flow for power optimization. PONO enables power-oriented circuit library building and fills the gap in generating circuits near the Pareto frontier in PPA (Power, Performance, and Area). It manifests superiority in power reduction over traditional one in rewrite, a key logic optimization algorithm. We test PONO on EFPL benchmarks, and it shows 8.7% less power consumption without degrading the post-place-and-route performance and area.

## 中文摘要

生成为局部替换所用的高质量子电路是逻辑综合中一项有效的优化技术。已有大量关于生成面积最优和延迟最优子电路的工作，极大提升了逻辑优化的质量。然而，面向功耗的子电路生成却鲜有讨论，而在后 15nm 时代优化功耗是极为重要的关切。我们提出了 PONO，一种基于 SMT 的近最优子电路生成流程，用于功耗优化。PONO 支持构建面向功耗的电路库，填补了在 PPA（功耗、性能与面积）中生成接近帕累托前沿电路的空白。在重写（rewrite）这一关键逻辑优化算法中，它相较传统方法在降低功耗方面展现出优越性。我们在 EPFL 基准上测试了 PONO，结果表明其在布局布线后的性能和面积不退化的情况下，功耗降低 8.7%。

## 英文关键词

logic synthesis ; SMT problem ; synthesis for low power ; sub-circuit generation ; Pareto frontier

## 中文关键词

逻辑综合；SMT 问题；低功耗综合；子电路生成；帕累托前沿

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
