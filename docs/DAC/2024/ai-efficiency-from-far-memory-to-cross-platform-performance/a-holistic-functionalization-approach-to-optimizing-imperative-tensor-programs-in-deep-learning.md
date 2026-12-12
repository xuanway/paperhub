---
title: "A Holistic Functionalization Approach to Optimizing Imperative Tensor Programs in Deep Learning"
description: "DAC 2024 · AI Efficiency From Far Memory to Cross-Platform Performance · 一种面向深度学习命令式张量程序优化的整体函数化方法"
tags:
  - "DAC2024"
  - "functionalization"
  - "tensor programs"
  - "operator fusion"
---

# A Holistic Functionalization Approach to Optimizing Imperative Tensor Programs in Deep Learning

**中文标题：** 一种面向深度学习命令式张量程序优化的整体函数化方法

**所属 Session：** [AI Efficiency From Far Memory to Cross-Platform Performance](index.md) · [DAC 2024](../index.md)

**作者：** Jinming Ma, Xiuhong Li, Zihan Wang, Xingcheng Zhang, Shengen Yan, Yuting Chen, Yueqian Zhang, Minxi Jin, Lijuan Jiang, Yun (Eric) Liang, Chao Yang, Dahua Lin

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a200；[DOI](https://doi.org/10.1145/3649329.3658483)

## 英文摘要

As deep learning empowers various fields, many domain-specific non-neural network operators have been proposed to improve the accuracy of deep learning models. Researchers often use the imperative programming diagram (PyTorch) to express these new operators, leaving the fusion optimization of these operators to deep learning compilers. Unfortunately, the inherent side effects introduced by imperative tensor programs, especially tensor-level mutations, often make optimization extremely difficult. Previous works either fail to eliminate the side effects of tensor-level mutations or require programmers to manually analyze and transform them. In this paper, we present a holistic functionalization approach (TensorSSA) to optimizing imperative tensor programs beyond control flow boundaries. We first introduce TensorSSA intermediate representation for removing tensor-level mutation and expanding the scope and ability of operator fusion. Based on TensorSSA IR, we propose a TensorSSA conversion algorithm that performs functionalization crossing the boundary of control flow. TensorSSA achieves a 1.79X (1.34X on average) speedup in representative deep learning tasks than state-of-the-art works.

## 中文摘要

随着深度学习赋能各个领域，许多领域特定的非神经网络算子被提出以提升深度学习模型的精度。研究者常使用命令式编程图（PyTorch）来表达这些新算子，而将这些算子的融合优化留给深度学习编译器。遗憾的是，命令式张量程序所固有的副作用，尤其是张量级原地修改（mutation），往往使优化变得极为困难。此前的工作要么无法消除张量级原地修改的副作用，要么要求程序员手工分析和变换。本文提出了一种整体函数化方法（TensorSSA），用于跨控制流边界优化命令式张量程序。我们首先引入 TensorSSA 中间表示，以消除张量级原地修改并扩展算子融合的范围与能力。基于 TensorSSA IR，我们提出了一种 TensorSSA 转换算法，能够跨越控制流边界执行函数化。在代表性深度学习任务中，TensorSSA 相较最先进的工作实现了 1.79X（平均 1.34X）的加速。

## 英文关键词

functionalization ; tensor programs ; operator fusion ; SSA intermediate representation ; control flow

## 中文关键词

函数化；张量程序；算子融合；SSA 中间表示；控制流

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
