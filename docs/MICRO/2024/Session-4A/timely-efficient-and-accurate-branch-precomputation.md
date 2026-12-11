---
title: "Timely, Efficient, and Accurate Branch Precomputation"
description: "MICRO 2024 · Session 4A · 及时、高效且准确的分支预计算"
tags:
  - "MICRO2024"
  - "Branch Prediction"
  - "Precomputation"
---

# Timely, Efficient, and Accurate Branch Precomputation

**中文标题：** 及时、高效且准确的分支预计算

**所属 Session：** [Session 4A](index.md) · [MICRO 2024](../index.md)

**作者：** Aniket Deshmukh, Lingzhe (Chester) Cai, Yale N. Patt

**来源：** MICRO 2024，pp. 480–492；[DOI](https://doi.org/10.1109/MICRO61859.2024.00043)

## 英文摘要

Out-of-order cores rely on high-accuracy branch predictors to supply useful instructions to the processor backend. However, there remains a large fraction of mispredictions caused by hard-to-predict (H2P) branches that modern predictors have been unable to improve. Precomputation is an alternative to prediction that speculatively executes the dependence chain of a branch earlier to override the branch predictor at Fetch time. However, prior work sacrifices H2P branch coverage and precomputation accuracy to produce timely results. Our work relaxes this timeliness constraint by using precomputation results to issue early misprediction flushes instead of overriding the branch predictor. This allows us to construct a highly accurate precomputation thread with good misprediction coverage, without sacrificing timeliness. The thread is efficient as it utilizes on-core execution resources and re-uses existing hardware for issuing early flushes. Using our Timely, Efficient, and Accurate thread for precomputation yields a 10.1% improvement in performance over an aggressive baseline OoO core.

## 中文摘要

乱序核依赖高准确度的分支预测器为处理器后端供给有用指令。然而，仍有相当比例的误预测源于现代预测器始终无法改善的难预测（hard-to-predict，H2P）分支。预计算是预测之外的另一条途径：它提前推测执行某一分支的依赖链，从而在取指阶段覆盖分支预测器的结果。但此前工作为了及时得到结果而牺牲了 H2P 分支覆盖率与预计算准确度。我们的工作放宽了这一及时性约束——不再用预计算结果覆盖分支预测器，而是用其触发提前的误预测冲刷。这使我们能够构造一个高准确度、且具备良好误预测覆盖率的预计算线程，同时不牺牲及时性。该线程是高效的，因为它利用核内执行资源，并复用既有硬件来发起提前冲刷。使用我们这种及时、高效且准确的预计算线程，相比激进的基线乱序核取得 10.1% 的性能提升。

## 英文关键词

Branch Prediction; Precomputation

## 中文关键词

分支预测；预计算

[返回 Session 4A](index.md) · [MICRO 2024 主页](../index.md)
