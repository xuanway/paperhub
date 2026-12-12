---
title: "Ink: Efficient Incremental k-Critical Path Generation"
description: "DAC 2024 · Racing Against Time: Innovations in Timing · Ink：高效的增量式 k 关键路径生成"
tags:
  - "DAC2024"
  - "critical path generation"
  - "incremental algorithm"
  - "static timing analysis"
---

# Ink: Efficient Incremental k-Critical Path Generation

**中文标题：** Ink：高效的增量式 k 关键路径生成

**所属 Session：** [Racing Against Time: Innovations in Timing](index.md) · [DAC 2024](../index.md)

**作者：** Che Chang, Tsung-Wei Huang, Dian-Lun Lin, Guannan Guo, Shiju Lin

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a11；[DOI](https://doi.org/10.1145/3649329.3655897)

## 英文摘要

Critical Path Generation (CPG) is crucial for static timing analysis (STA) applications to validate timing constraints. Recent years have witnessed CPG algorithms that can rank 𝑘 critical paths efficiently and accurately. However, they all suffer from the lack of incrementality, which is the ability to quickly update critical paths after the circuit is incrementally modified. To solve this problem, we introduce Ink, an efficient incremental CPG algorithm. Inspired by the large path trace similarity between adjacent CPG queries, Ink identifies a set of paths to reuse for the next query and effectively prunes the path search space. We have demonstrated the promising performance of Ink on large circuit benchmarks. Ink is up to 22.4× faster and consumes up to 31% less memory than a state-of-the-art timer when generating one million paths on a large design.

## 中文摘要

关键路径生成（Critical Path Generation，CPG）对于静态时序分析（STA）应用验证时序约束至关重要。近年来已出现能够高效且准确地对 k 条关键路径进行排序的 CPG 算法。然而，它们都缺乏增量性，即在电路被增量修改后快速更新关键路径的能力。为解决这一问题，我们引入 Ink，一种高效的增量式 CPG 算法。受相邻 CPG 查询之间存在的巨大路径迹相似性启发，Ink 识别出一组可复用于下一次查询的路径，并有效剪枝路径搜索空间。我们已在大型电路基准上展示了 Ink 令人满意的性能。在大型设计上生成一百万条路径时，Ink 比最先进的时序器快 22.4×，且内存消耗最多减少 31%。

## 英文关键词

critical path generation ; incremental algorithm ; static timing analysis ; path search pruning ; circuit benchmarks

## 中文关键词

关键路径生成；增量算法；静态时序分析；路径搜索剪枝；电路基准

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
