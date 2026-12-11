---
title: "Bosehedral: Compiler Optimization for Bosonic Quantum Computing"
description: "ISCA 2024 · Session 3B · Bosehedral：面向玻色量子计算的编译器优化"
tags:
  - "ISCA2024"
  - "Bosonic Quantum Computing"
  - "Gaussian Boson Sampling"
  - "Compiler Optimization"
---

# Bosehedral: Compiler Optimization for Bosonic Quantum Computing

**中文标题：** Bosehedral：面向玻色量子计算的编译器优化

**所属 Session：** [Session 3B](index.md) · [ISCA 2024](../index.md)

**作者：** Junyu Zhou, Yuhao Liu, Yunong Shi, Ali Javadi-Abhari, Gushu Li

**来源：** ISCA 2024，pp. 261–276；[DOI](https://doi.org/10.1109/ISCA59077.2024.00028)

## 英文摘要

Bosonic quantum computing, based on the infinite-dimensional qumodes, has shown promise for various practical applications that are classically hard. However, the lack of compiler optimizations has hindered its full potential. This paper introduces Bosehedral, an efficient compiler optimization framework for (Gaussian) Boson sampling on Bosonic quantum hardware. Bosehedral overcomes the challenge of handling infinite-dimensional qumode gate matrices by performing all its program analysis and optimizations at a higher algorithmic level, using a compact unitary matrix representation. It optimizes qumode gate decomposition and logical-to-physical qumode mapping, and introduces a tunable probabilistic gate dropout method. Overall, Bosehedral significantly improves the performance by accurately approximating the original program with much fewer gates. Our evaluation shows that Bosehedral can largely reduce the program size but still maintain a high approximation fidelity, which can translate to significant end-to-end application performance improvement.

## 中文摘要

基于无限维量子模式（qumode）的玻色量子计算，已在多种经典计算难以处理的实用应用中展现出前景。然而，编译器优化的缺失阻碍了其潜力的充分发挥。本文提出 Bosehedral，一个面向玻色量子硬件上（高斯）玻色采样（Gaussian Boson Sampling）的高效编译器优化框架。Bosehedral 借助紧凑的酉矩阵（unitary matrix）表示，将全部程序分析与优化都在更高的算法层次上完成，从而克服了处理无限维 qumode 门矩阵所带来的挑战。它优化 qumode 门分解以及逻辑 qumode 到物理 qumode 的映射，并引入一种可调的概率性门丢弃（probabilistic gate dropout）方法。总体而言，Bosehedral 通过以远少的门数量精确地逼近原程序，显著提升了性能。我们的评估表明，Bosehedral 能够大幅减小程序规模，同时仍保持很高的逼近保真度（approximation fidelity），而这可以转化为端到端应用性能的显著提升。

## 英文关键词

Bosonic Quantum Computing; Gaussian Boson Sampling; Compiler Optimization

## 中文关键词

玻色量子计算；高斯玻色采样；编译器优化

[返回 Session 3B](index.md) · [ISCA 2024 主页](../index.md)
