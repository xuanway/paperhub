---
title: "MOPED: Efficient Motion Planning Engine with Flexible Dimension Support"
description: "HPCA 2024 · Accelerator (non-DNN)"
tags:
  - "HPCA2024"
  - "Accelerator (non-DNN)"
---

# MOPED: Efficient Motion Planning Engine with Flexible Dimension Support

**作者：** Lingyi Huang, Yu Gong, Yang Sui, Xiao Zang, Bo Yuan（Rutgers University）

**会议：** HPCA 2024，pp. 483–497；[DOI](https://doi.org/10.1109/HPCA57654.2024.00043)

---

## 中文标题

MOPED：支持灵活维度的运动规划引擎

## 英文摘要

Motion planning aims to compute the high-quality and collision-free robotic trajectory. To solve the planning problems defined in varying dimensional sizes, motion planners, especially sampling-based, are typically computation intensive because of the costly kernel operations, and computation inefficient due to the inherent sequential processing scheme, hindering their efficient deployment. To address these challenges and enable real-time highly efficient motion planning, this paper proposes MOPED, an algorithm and hardware co-design for sampling-based motion planning engine with flexible dimension support. At the algorithm level, MOPED proposes a two-stage processing scheme to reduce the frequency and unit cost of collision check. It also fully leverages the spatial information and unique property of planning process to enable low-cost approximated neighbor search. At the hardware level, MOPED proposes a correctness-ensured speculative processing scheme to overcome the serialization problem. It also develop a multi-level caching strategy to reduce data movement and resolve resource conflict. We demonstrate the effectiveness of MOPED via implementing a design example with CMOS 28nm technology via synthesizing. Compared with the baseline motion planning processors, MOPED brings significant improvement on throughput, energy efficiency and area efficiency.

## 中文摘要

运动规划旨在计算高质量且无碰撞的机器人轨迹。为求解定义在不同维度规模下的规划问题，运动规划器（尤其是基于采样的规划器）通常因核心操作代价高昂而计算密集，又因固有的串行处理方式而计算低效，从而阻碍其高效部署。为应对这些挑战并实现实时高效的运动规划，本文提出 MOPED——一种面向基于采样的运动规划引擎、支持灵活维度的算法与硬件协同设计。在算法层面，MOPED 提出两阶段处理方案，以降低碰撞检测的频率与单位代价；它还充分利用空间信息与规划过程的独特性质，实现低成本的近似近邻搜索。在硬件层面，MOPED 提出一种保证正确性的推测式处理方案，以克服串行化问题；它还设计了多级缓存策略，以减少数据移动并化解资源冲突。我们通过综合实现一个基于 CMOS 28nm 工艺的设计实例，验证了 MOPED 的有效性。相比基线运动规划处理器，MOPED 在吞吐、能效与面积效率上均有显著提升。

## 英文关键词

VLSI; Hardware architecture; Motion planning

## 中文关键词

超大规模集成电路；硬件架构；运动规划

[返回 Session 3C](index.md) · [HPCA 2024 主页](../index.md)
