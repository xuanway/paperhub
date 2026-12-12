---
title: "Neural Barrier Certificates Synthesis of NN-Controlled Continuous Systems via Counterexample-Guided Learning"
description: "DAC 2024 · Learn and Fuzz! · 基于反例引导学习的神经网络控制连续系统神经屏障证书综合"
tags:
  - "DAC2024"
  - "Safety verification"
  - "Neural barrier certificate"
  - "Controlled continuous dynamical system"
---

# Neural Barrier Certificates Synthesis of NN-Controlled Continuous Systems via Counterexample-Guided Learning

**中文标题：** 基于反例引导学习的神经网络控制连续系统神经屏障证书综合

**所属 Session：** [Learn and Fuzz!](index.md) · [DAC 2024](../index.md)

**作者：** Hanrui Zhao, Niuniu Qi, Mengxin Ren, Xia Zeng, Zhenbing Zeng, Zhengfeng Yang

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a69；[DOI](https://doi.org/10.1145/3649329.3658256)

## 英文摘要

There is a pressing need to ensure the safety of closed-loop systems with neural network controllers, as they are often incorporated into safety-critical applications. To address this issue, we propose a novel approach for generating barrier certificates, which combines counterexample-guided learning with efficient Sum-OfSquares (SOS) based verification. By leveraging barrier certificate candidates obtained from the learning phase, our proposed method offers an efficient verification procedure that solves three Linear Matrix Inequality (LMI) constraint feasibility testing problems, instead of relying on an SMT solver to verify the barrier certificate conditions. We conduct comparison experiments on a set of benchmarks, demonstrating the advantages of our method in terms of efficiency and scalability, which enable effective verification of high-dimensional systems.

## 中文摘要

由于神经网络控制器常被用于安全攸关应用中，确保含神经网络控制器的闭环系统的安全性有着迫切需求。为解决该问题，我们提出一种生成屏障证书（barrier certificate）的新方法，它将反例引导学习与高效的基于平方和（SOS）的验证相结合。借助学习阶段获得的屏障证书候选，我们提出的方法提供了一种高效的验证流程，通过求解三个线性矩阵不等式（LMI）约束可行性检验问题，而无需依赖 SMT 求解器来验证屏障证书条件。我们在一组基准测试上开展了对比实验，结果表明我们的方法在效率与可扩展性方面具有优势，可有效验证高维系统。

## 英文关键词

Safety verification ; Neural barrier certificate ; Controlled continuous dynamical system ; Counterexample guidance ; Sum-of-Squares (SOS) Verification

## 中文关键词

安全性验证；神经屏障证书；受控连续动力系统；反例引导；平方和（SOS）验证

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
