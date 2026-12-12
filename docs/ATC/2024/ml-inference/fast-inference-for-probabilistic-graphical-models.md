---
title: "Fast Inference for Probabilistic Graphical Models"
description: "ATC 2024 · ML Inference · 概率图模型的快速推理"
tags:
  - "ATC2024"
  - "probabilistic graphical models"
  - "approximate inference"
  - "importance sampling"
---

# Fast Inference for Probabilistic Graphical Models

**中文标题：** 概率图模型的快速推理

**所属 Session：** [ML Inference](index.md) · [ATC 2024](../index.md)

**作者：** Jiantong Jiang, Zeyi Wen, Atif Mansoor, Ajmal Mian

**来源：** ATC 2024，pp. 95–110；[官方页面](https://www.usenix.org/conference/atc24/presentation/jiang)

## 英文摘要

Probabilistic graphical models (PGMs) have attracted much attention due to their firm theoretical foundation and inherent interpretability. However, existing PGM inference systems are inefficient and lack sufficient generality, due to issues with irregular memory accesses, high computational complexity, and modular design limitation. In this paper, we present FastPGM, a fast and parallel PGM inference system for importance sampling-based approximate inference algorithms. Fast-PGM incorporates careful memory management techniques to reduce memory consumption and enhance data locality. It also employs computation and parallelization optimizations to reduce computational complexity and improve the overall efficiency. Furthermore, Fast-PGM offers high generality and flexibility, allowing easy integration with all the mainstream importance sampling-based algorithms. The system abstraction of Fast-PGM facilitates easy optimizations, extensions, and customization for users. Extensive experiments show that Fast-PGM achieves 3 to 20 times speedup over the state-of-the-art implementation. Fast-PGM source code is freely available at https://github.com/jjiantong/FastPGM.

## 中文摘要

概率图模型（PGM）因其坚实的理论基础与内在的可解释性而备受关注。然而，由于不规则内存访问、高计算复杂度以及模块化设计的局限等问题，现有的 PGM 推理系统效率低下且缺乏足够的通用性。本文提出 FastPGM，一个面向基于重要性采样的近似推理算法的快速并行 PGM 推理系统。FastPGM 通过专门的数据结构设计来降低内存消耗并增强数据局部性。它还采用计算与并行化优化来降低计算复杂度并提升整体效率。此外，FastPGM 具有高度的通用性与灵活性，可以轻松集成所有主流的基于重要性采样的算法。FastPGM 的系统抽象便于用户进行优化、扩展与定制。大量实验表明，FastPGM 相比当前最先进的实现取得了 3 到 20 倍的加速。FastPGM 的源代码已在 https://github.com/jjiantong/FastPGM 免费公开。

## 英文关键词

probabilistic graphical models ; approximate inference ; importance sampling ; parallelization ; data locality

## 中文关键词

概率图模型；近似推理；重要性采样；并行化；数据局部性

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
