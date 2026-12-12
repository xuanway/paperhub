---
title: "Efficient Equivalence Checking of Nonlinear Analog Circuits using Gradient Ascent"
description: "DAC 2024 · Analog Design Verification and Layout Synthesis Rethought · 利用梯度上升的非线性模拟电路高效等价性检查"
tags:
  - "DAC2024"
  - "equivalence checking"
  - "analog circuits"
  - "formal verification"
---

# Efficient Equivalence Checking of Nonlinear Analog Circuits using Gradient Ascent

**中文标题：** 利用梯度上升的非线性模拟电路高效等价性检查

**所属 Session：** [Analog Design Verification and Layout Synthesis Rethought](index.md) · [DAC 2024](../index.md)

**作者：** HedrichRolf Drechsler

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a51；[DOI](https://doi.org/10.1145/3649329.3658496)

## 英文摘要

In this paper, we present an optimized methodology for performing state-space-based equivalence checking of nonlinear analog circuits by using a gradient-ascent-based search algorithm to efficiently traverse a common state space. Essentially, the method searches for critical regions where the functional behaviors of two circuit designs show the greatest divergence. The key challenges in this approach are the mapping of both designs onto a common canonical state space, the computation of the gradient, and the exclusion of unreachable regions within the state space. To address the first challenge, we use locally linearized systems and leverage the Kronecker Canonical Form (KCF). To facilitate the computation of the gradient, we employ a purpose-built target function, and to exclude unreachable regions, we utilize vector projection techniques. Through experiments with nonlinear analog circuits and a scalability analysis, we demonstrate the successful and efficient computation performed with the proposed methodology, achieving speedups of up to 468 times.

## 中文摘要

本文提出一种优化方法学，用于执行基于状态空间的非线性模拟电路等价性检查，其中利用基于梯度上升的搜索算法高效遍历公共状态空间。本质上，该方法搜索两个电路设计的功能行为出现最大差异的关键区域。该方法中的关键挑战在于：将两个设计映射到一个公共的规范状态空间、梯度的计算，以及排除状态空间内不可达的区域。为解决第一个挑战，我们使用局部线性化系统并借助 Kronecker 标准型（Kronecker Canonical Form，KCF）。为便于梯度计算，我们采用一个专门构建的目标函数；为排除不可达区域，我们利用向量投影技术。通过对非线性模拟电路的实验与可扩展性分析，我们证明了所提方法学能够成功且高效地完成计算，最高取得 468 倍的加速。

## 英文关键词

equivalence checking ; analog circuits ; formal verification ; statespace methods ; gradient methods

## 中文关键词

等价性检查；模拟电路；形式验证；状态空间方法；梯度方法

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
