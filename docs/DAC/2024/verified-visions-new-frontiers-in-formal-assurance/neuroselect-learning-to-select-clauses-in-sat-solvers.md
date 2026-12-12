---
title: "NeuroSelect: Learning to Select Clauses in SAT Solvers"
description: "DAC 2024 · Verified Visions: New Frontiers in Formal Assurance · NeuroSelect：学习在 SAT 求解器中选择子句"
tags:
  - "DAC2024"
  - "SAT solver"
  - "clause deletion"
  - "machine learning"
---

# NeuroSelect: Learning to Select Clauses in SAT Solvers

**中文标题：** NeuroSelect：学习在 SAT 求解器中选择子句

**所属 Session：** [Verified Visions: New Frontiers in Formal Assurance](index.md) · [DAC 2024](../index.md)

**作者：** Hongduo Liu, Peng Xu, Yuan Pu, Lihao Yin, Hui-Ling Zhen, Mingxuan Yuan, Tsung-Yi Ho, Bei Yu

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a131；[DOI](https://doi.org/10.1145/3649329.3656250)

## 英文摘要

Modern SAT solvers depend on conflict-driven clause learning to avoid recurring conflicts. Deleting less valuable learned clauses is a crucial component of modern SAT solvers to ensure efficiency. However, a single clause deletion policy cannot guarantee optimal performance on all SAT instances. This paper introduces a new clause deletion metric to diversify existing clause deletion policies. Then, we propose to use machine learning to evaluate and select clause deletion policies adaptively based on the input instance. We show that our method can reduce the runtime of the state-of-the-art SAT solver Kissat by 5.8% on large industry benchmarks.

## 中文摘要

现代 SAT 求解器依赖冲突驱动子句学习来避免重复冲突。删除价值较低的学习子句是现代 SAT 求解器确保效率的关键组成部分。然而，单一的子句删除策略无法保证在所有 SAT 实例上都取得最优性能。本文引入一种新的子句删除度量，以丰富现有的子句删除策略。随后，我们提出使用机器学习，根据输入实例自适应地评估并选择子句删除策略。我们表明，该方法在大型工业基准上可将最先进 SAT 求解器 Kissat 的运行时间降低 5.8%。

## 英文关键词

SAT solver ; clause deletion ; machine learning ; learned clauses ; adaptive policy selection

## 中文关键词

SAT 求解器；子句删除；机器学习；学习子句；自适应策略选择

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
