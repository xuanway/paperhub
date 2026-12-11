---
title: "The TYR Dataflow Architecture: Improving Locality by Taming Parallelism"
description: "MICRO 2024 · Session 8B · Tyr 数据流架构：以约束并行度改善局部性"
tags:
  - "MICRO2024"
  - "Dataflow"
  - "Parallelism"
  - "Locality"
---

# The TYR Dataflow Architecture: Improving Locality by Taming Parallelism

**中文标题：** Tyr 数据流架构：以约束并行度改善局部性

**所属 Session：** [Session 8B](index.md) · [MICRO 2024](../index.md)

**作者：** Nikhil Agarwal, Mitchell Fream, Souradip Ghosh, Brian C. Schwedock, Nathan Beckmann

**来源：** MICRO 2024，pp. 1184–1200；[DOI](https://doi.org/10.1109/MICRO61859.2024.00089)

## 英文摘要

Architectures should aim to maximize parallelism within a machine's finite memories, but prior designs tend to extremes, either maximizing parallelism or minimizing state. In particular, prior unordered dataflow architectures suffer from a parallelism explosion that creates unbounded state, requires prohibitively large associative memories, and risks deadlock. The few architectures that successfully navigate the parallelism-state tradeoff are limited to embarrassingly parallel programs. Tyr is a new, general-purpose unordered dataflow architecture that achieves high parallelism with bounded state. The key insight is that prior unordered dataflow architectures are overly conservative, unnecessarily allocating tags from a single, global tag space. Tyr exploits program structure to break up tags into local tag spaces that operate independently. Local tag spaces eliminate tag competition between co-dependent parts of the program, provably guaranteeing forward progress with only two tags per local tag space. Tyr thus opens the door to an efficient, scalable implementation of unordered dataflow. Simulation of parallel programs demonstrates that Tyr achieves parallelism nearly identical to a naïve unordered dataflow architecture with orders-of-magnitude less state.

## 中文摘要

架构设计应在机器有限的内存范围内最大化并行度，但此前设计往往走向极端：要么最大化并行度，要么最小化状态。尤其是，此前的无序数据流架构会遭遇“并行爆炸”，从而产生无界状态、需要大得不可行的关联存储器，并带来死锁风险。少数能够成功把握并行度与状态权衡的架构，仅适用于天然并行的程序。Tyr 是一种新的通用无序数据流架构，可在状态有界的前提下实现高并行度。其关键洞见在于：此前的无序数据流架构过于保守，不必要地从单一全局标签空间分配标签。Tyr 利用程序结构将标签划分为彼此独立运作的局部标签空间。局部标签空间消除了程序中相互依赖部分之间的标签竞争，并可证明地保证：每个局部标签空间仅需两个标签即可维持前向进展。因此，Tyr 为无序数据流的高效、可扩展实现打开了大门。对并行程序的仿真表明，Tyr 所达到的并行度与朴素无序数据流架构几乎相同，而所需状态却少几个数量级。

## 英文关键词

Dataflow; parallelism; locality

## 中文关键词

数据流；并行度；局部性

[返回 Session 8B](index.md) · [MICRO 2024 主页](../index.md)
