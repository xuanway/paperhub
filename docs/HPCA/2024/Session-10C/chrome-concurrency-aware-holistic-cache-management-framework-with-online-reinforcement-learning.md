---
title: "CHROME: Concurrency-Aware Holistic Cache Management Framework with Online Reinforcement Learning"
description: "HPCA 2024 · Cache & Memory System"
tags:
  - "HPCA2024"
  - "Cache & Memory System"
---

# CHROME: Concurrency-Aware Holistic Cache Management Framework with Online Reinforcement Learning

**作者：** Xiaoyang Lu, Xian-He Sun（Illinois Institute of Technology）；Hamed Najafi, Jason Liu（Florida International University）

**会议：** HPCA 2024，pp. 1246–1259；[DOI](https://doi.org/10.1109/HPCA57654.2024.00090)

---

## 中文标题

CHROME：基于在线强化学习的并发感知整体缓存管理框架

## 英文摘要

Cache management is a critical aspect of computer architecture, encompassing techniques such as cache replacement, bypassing, and prefetching. Existing research has often focused on individual techniques, overlooking the potential benefits of joint optimization. Moreover, many of these approaches rely on static and intuition-driven policies, limiting their performance under complex and dynamic workloads. To address these challenges, this paper introduces CHROME, a novel concurrency-aware cache management framework. CHROME takes a holistic approach by seamlessly integrating intelligent cache replacement and bypassing with pattern-based prefetching. By leveraging online reinforcement learning, CHROME dynamically adapts cache decisions based on multiple program features and applies a reward for each decision that considers the accuracy of the action and the system-level feedback information. Our performance evaluation demonstrates that CHROME outperforms current state-of-the-art schemes, exhibiting significant improvements in cache management. Notably, CHROME achieves a remarkable performance boost of up to 13.7% over the traditional LRU method in multi-core systems with only modest overhead.

## 中文摘要

缓存管理是计算机体系结构的关键一环，涵盖缓存替换、旁路与预取等技术。现有研究往往聚焦于单项技术，忽视了联合优化的潜在收益。此外，其中许多方法依赖静态且由直觉驱动的策略，在复杂动态工作负载下性能受限。为应对这些挑战，本文提出 CHROME——一种新颖的并发感知缓存管理框架。CHROME 采取整体性方法，将智能缓存替换与旁路同基于模式的预取无缝集成。借助在线强化学习，CHROME 依据多种程序特征动态调整缓存决策，并为每个决策施加一个同时考虑动作准确性与系统级反馈信息的奖励。性能评估表明，CHROME 优于当前最先进方案，在缓存管理上有显著改善。值得注意的是，在多核系统中，CHROME 仅带来很小的开销，却相比传统 LRU 方法取得高达 13.7% 的性能提升。

## 英文关键词

cache management; reinforcement learning; cache replacement; cache bypassing; prefetching

## 中文关键词

缓存管理；强化学习；缓存替换；缓存旁路；预取

[返回 Session 10C](index.md) · [HPCA 2024 主页](../index.md)
