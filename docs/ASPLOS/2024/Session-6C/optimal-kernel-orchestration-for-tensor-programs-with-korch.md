---
title: "Optimal Kernel Orchestration for Tensor Programs with Korch"
description: "ASPLOS 2024 · Session 6C · 基于 Korch 的张量程序最优内核编排"
tags:
  - "ASPLOS2024"
  - "tensor program"
  - "kernel orchestration"
  - "machine learning compiler"
---

# Optimal Kernel Orchestration for Tensor Programs with Korch

**中文标题：** 基于 Korch 的张量程序最优内核编排

**所属 Session：** [Session 6C](index.md) · [ASPLOS 2024](../index.md)

**作者：** Muyan Hu, Ashwin Venkatram, Shreyashri Biswas, Balamurugan Marimuthu, Bohan Hou, Gabriele Oliaro, Haojie Wang, Liyan Zheng, Xupeng Miao, Jidong Zhai, Zhihao Jia

**来源：** ASPLOS 2024 第 3 卷，pp. 755–769；[DOI](https://doi.org/10.1145/3620666.3651383)

## 英文摘要

Kernel orchestration is the task of mapping the computation defined in different operators of a deep neural network (DNN) to the execution of GPU kernels on modern hardware platforms. Prior approaches optimize kernel orchestration by greedily applying operator fusion, which fuses the computation of multiple operators into a single kernel, and miss a variety of optimization opportunities in kernel orchestration. This paper presents Korch, a tensor program optimizer that discovers optimal kernel orchestration strategies for tensor programs. Instead of directly fusing operators, Korch first applies operator fission to decompose tensor operators into a small set of basic tensor algebra primitives. This decomposition enables a diversity of fine-grained, inter-operator optimizations. Next, Korch optimizes kernel orchestration by formalizing it as a constrained optimization problem, leveraging an off-the-shelf binary linear programming solver to discover an optimal orchestration strategy, and generating an executable that can be directly deployed on modern GPU platforms. Evaluation on a variety of DNNs shows that Korch outperforms existing tensor program optimizers by up to 1.7× on V100 GPUs and up to 1.6× on A100 GPUs. Korch is publicly available at https://github.com/humuyan/Korch.

## 中文摘要

内核编排是将深度神经网络（DNN）不同算子中定义的计算映射到现代硬件平台上 GPU 内核执行的任务。以往方法通过贪心地应用算子融合（将多个算子的计算融合到单个内核中）来优化内核编排，遗漏了内核编排中的诸多优化机会。本文提出 Korch，一个为张量程序发现最优内核编排策略的张量程序优化器。Korch 不直接融合算子，而是先应用算子裂变（operator fission），将张量算子分解为一小组基本张量代数原语。这种分解促成了多样化的细粒度跨算子优化。接下来，Korch 将内核编排形式化为一个约束优化问题，利用现成的二元线性规划求解器发现最优编排策略，并生成可直接部署在现代 GPU 平台上的可执行文件。在多种 DNN 上的评估表明，Korch 在 V100 GPU 上最高优于现有张量程序优化器 1.7×，在 A100 GPU 上最高优于 1.6×。Korch 已在 https://github.com/humuyan/Korch 公开可用。

## 英文关键词

tensor program ; kernel orchestration ; machine learning compiler

## 中文关键词

张量程序；内核编排；机器学习编译器

[返回 Session 6C](index.md) · [ASPLOS 2024 主页](../index.md)