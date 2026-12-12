---
title: "Efficient Approximate Decomposition Solver using Ising Model"
description: "DAC 2024 · Buckle Up for Next Generation Computing Models and Hardware · 基于 Ising 模型的高效近似分解求解器"
tags:
  - "DAC2024"
  - "Ising Model"
  - "Approximate Boolean Decomposition"
  - "Lookup Table"
---

# Efficient Approximate Decomposition Solver using Ising Model

**中文标题：** 基于 Ising 模型的高效近似分解求解器

**所属 Session：** [Buckle Up for Next Generation Computing Models and Hardware](index.md) · [DAC 2024](../index.md)

**作者：** Weihua Xiao, Tingting Zhang, Xingyue Qian, Jie Han, Weikang Qian

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a177；[DOI](https://doi.org/10.1145/3649329.3657387)

## 英文摘要

Computing with memory is an energy-efficient computing approach. It pre-computes a function and stores its values in a lookup table (LUT), which can be retrieved at runtime. Approximate Boolean decomposition reduces the LUT size for implementing complex functions, but it takes a long time to find a decomposition with a minimal error. In this work, to address this issue, we propose an efficient Ising model-based approximate Boolean decomposition solver. First, a new column-based approximate disjoint decomposition method is proposed to fit the Ising model. Then, it is adapted to the Ising model-based optimization solver. Moreover, two improvement techniques are developed for an efficient search of the approximate disjoint decomposition when using simulated bifurcation to solve the Ising model. Experimental results show that compared to the state-of-the-art work, our approach achieves a 11% smaller mean error distance with an average 1.16× speedup when approximately decomposing 16-input Boolean functions.

## 中文摘要

用存储器进行计算（Computing with memory）是一种高能效的计算方法。它预先计算一个函数并将其值存储在查找表（lookup table，LUT）中，运行时即可检索这些值。近似布尔分解可减小用于实现复杂函数的 LUT 规模，但找到一个误差最小的分解需要很长时间。在本工作中，为解决该问题，我们提出一种高效的基于 Ising 模型的近似布尔分解求解器。首先，提出一种新的基于列的近似不相交分解方法，以适配 Ising 模型。然后，将其适配到基于 Ising 模型的优化求解器中。此外，为在使用模拟分岔（simulated bifurcation）求解 Ising 模型时高效搜索近似不相交分解，我们开发了两种改进技术。实验结果表明，与最先进的工作相比，我们的方法在近似分解 16 输入布尔函数时，平均误差距离减小 11%，并取得平均 1.16× 的加速。

## 英文关键词

Ising Model ; Approximate Boolean Decomposition ; Lookup Table ; Simulated Bifurcation ; Computing-in-Memory

## 中文关键词

Ising 模型；近似布尔分解；查找表；模拟分岔；存内计算

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
