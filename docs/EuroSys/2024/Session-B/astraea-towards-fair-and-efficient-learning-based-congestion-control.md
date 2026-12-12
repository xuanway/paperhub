---
title: "Astraea: Towards Fair and Efficient Learning-based Congestion Control"
description: "EuroSys 2024 · Session B · Astraea：面向公平且高效的学习型拥塞控制"
tags:
  - "EuroSys2024"
  - "Congestion Control"
  - "Reinforcement Learning"
  - "Transport Protocol"
---

# Astraea: Towards Fair and Efficient Learning-based Congestion Control

**中文标题：** Astraea：面向公平且高效的学习型拥塞控制

**所属 Session：** [Session B](index.md) · [EuroSys 2024](../index.md)

**作者：** Xudong Liao, Han Tian, Chaoliang Zeng, Xinchen Wan, Kai Chen（Hong Kong University of Science and Technology）

**来源：** EuroSys 2024，pp. 99–114；[DOI](https://doi.org/10.1145/3627703.3650069)

## 英文摘要

Recent years have witnessed a plethora of learning-based solutions for congestion control (CC) that demonstrate better performance over traditional TCP schemes. However, they fail to provide consistently good convergence properties, including fairness, fast convergence and stability, due to the mismatch between their objective functions and these properties. Despite being intuitive, integrating these properties into existing learning-based CC is challenging, because: 1) their training environments are designed for the performance optimization of single flow but incapable of cooperative multi-flow optimization, and 2) there is no directly measurable metric to represent these properties into the training objective function. We present Astraea, a new learning-based congestion control that ensures fast convergence to fairness with stability. At the heart of Astraea is a multi-agent deep reinforcement learning framework that explicitly optimizes these convergence properties during the training process by enabling the learning of interactive policy between multiple competing flows, while maintaining high performance. We further build a faithful multi-flow environment that emulates the competing behaviors of concurrent flows, explicitly expressing convergence properties to enable their optimization during training. We have fully implemented Astraea and our comprehensive experiments show that Astraea can quickly converge to fairness point and exhibit better stability than its counterparts. Forexample, Astraea achieves near-optimal bandwidth sharing (i.e., fairness) when multiple flows compete for the same bottleneck, delivers up to 8.4× faster convergence speed and 2.8× smaller throughput deviation, while achieving comparable or even better performance over prior solutions.

## 中文摘要

近年来涌现出大量基于学习的拥塞控制（CC）方案，其性能优于传统 TCP 方案。然而，由于它们的目标函数与公平性、快速收敛、稳定性等收敛性质之间存在错配，这些方案无法持续提供良好的收敛性质。将这些性质直接融入现有学习型 CC 虽然在直觉上可行，却面临两大挑战：1）其训练环境是为单流性能优化而设计的，无法开展多流协同优化；2）缺乏可直接度量的指标来把这些性质写入训练目标函数。本文提出 Astraea：一种新的学习型拥塞控制方案，可确保快速收敛至公平并保持稳定。Astraea 的核心是一个多智能体深度强化学习框架，它通过让多个竞争流之间学习交互策略，在训练过程中显式优化上述收敛性质，同时保持高性能。作者进一步构建了一个忠实的多流环境，可模拟并发流的竞争行为，并显式表达收敛性质以便在训练中加以优化。作者完整实现了 Astraea，全面实验表明 Astraea 能快速收敛到公平点并表现出优于同类方案的稳定性。例如，当多条流竞争同一瓶颈时，Astraea 实现了近乎最优的带宽共享（即公平性），收敛速度最高加快 8.4×，吞吐偏差降低 2.8×，同时性能与既有方案相当甚至更优。

## 英文关键词

Congestion Control; Reinforcement Learning; Transport Protocol

## 中文关键词

拥塞控制；强化学习；传输协议

[返回 Session B](index.md) · [EuroSys 2024 主页](../index.md)
