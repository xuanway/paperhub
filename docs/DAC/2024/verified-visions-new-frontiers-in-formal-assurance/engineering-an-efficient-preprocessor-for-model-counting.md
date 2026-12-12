---
title: "Engineering an Efficient Preprocessor for Model Counting"
description: "DAC 2024 · Verified Visions: New Frontiers in Formal Assurance · 面向模型计数的工程化高效预处理器"
tags:
  - "DAC2024"
  - "model counting"
  - "preprocessing"
  - "SAT solver"
---

# Engineering an Efficient Preprocessor for Model Counting

**中文标题：** 面向模型计数的工程化高效预处理器

**所属 Session：** [Verified Visions: New Frontiers in Formal Assurance](index.md) · [DAC 2024](../index.md)

**作者：** Mate Soos, Kuldeep S Meel

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a108；[DOI](https://doi.org/10.1145/3649329.3658489)

## 英文摘要

Given a formula 𝐹 , the problem of model counting is to compute the number of solutions (also known as models) of 𝐹 . Over the past decade, model counting has emerged as key building block of quantitative reasoning in design automation and artificial intelligence. Given the wide-ranging applications, scalability remains the major challenge. Motivated by the observation that the formula simplification can dramatically impact the performance of the state- of-the-art exact model counters, we design a new state-of-the-art preprocessor, Arjun2, that relies on tight integration of techniques. The design of Arjun2 is motivated from our observation that it is often beneficial to employ preprocessing techniques whose overhead may be prohibitive for the task of SAT solving but not for model counting: accordingly, we rely on a specifically tailored SAT solver design for redundancy detection, sampling-boosted backbone detection, as well as storing of redundancy information for the purposes of improving propagation within top-down model counters. Our detailed empirical evaluation demonstrates that Arjun2 achieves significant performance improvements over prior model counting preprocessors in terms of instance-size reductions achieved as well as the runtime improvements of the downstream model counters.

## 中文摘要

给定公式 𝐹 ，模型计数问题即计算 𝐹 的解（也称为模型）的数量。过去十年间，模型计数已成为设计自动化与人工智能中定量推理的关键构件。鉴于其广泛的应用，可扩展性仍是主要挑战。基于公式化简能够极大影响最先进的精确模型计数器性能这一观察，我们设计了一个新的最先进预处理器 Arjun2，它依赖于各项技术的紧密集成。Arjun2 的设计源于我们的观察：采用某些预处理技术往往是有益的，这些技术的开销对于 SAT 求解任务而言可能高得无法承受，但对模型计数则不然；据此，我们依赖一种专门定制的 SAT 求解器设计来进行冗余检测，采用采样增强的主干（backbone）检测，并存储冗余信息以改进自顶向下模型计数器内的传播。我们详细的实证评估表明，在实现的实例规模缩减以及下游模型计数器的运行时间改进方面，Arjun2 相较先前的模型计数预处理器取得了显著的性能提升。

## 英文关键词

model counting ; preprocessing ; SAT solver ; redundancy detection ; backbone detection

## 中文关键词

模型计数；预处理；SAT 求解器；冗余检测；主干检测

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
