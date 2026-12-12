---
title: "MASC: A Memory-Efficient Adjoint Sensitivity Analysis through Compression Using Novel Spatiotemporal Prediction"
description: "DAC 2024 · Analog Design Verification and Layout Synthesis Rethought · MASC：一种利用新颖时空预测进行压缩的内存高效伴随灵敏度分析"
tags:
  - "DAC2024"
  - "Circuit simulation"
  - "Adjoint Sensitivity"
  - "Data compression"
---

# MASC: A Memory-Efficient Adjoint Sensitivity Analysis through Compression Using Novel Spatiotemporal Prediction

**中文标题：** MASC：一种利用新颖时空预测进行压缩的内存高效伴随灵敏度分析

**所属 Session：** [Analog Design Verification and Layout Synthesis Rethought](index.md) · [DAC 2024](../index.md)

**作者：** Chenxi Li, Boyuan Zhang, Yongqiang Duan, Yang Li, Zuochang Ye, Weifeng Liu, Dingwen Tao, Zhou Jin

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a289；[DOI](https://doi.org/10.1145/3649329.3657393)

## 英文摘要

Adjoint sensitivity analysis is critical in modern integrated circuit design and verification, but its computational intensity grows significantly with the circuit size, the number of objective functions, and the accumulation of time points. This growth can impede its wider application. The intimate link between the forward integration in transient analysis and the reverse integration in adjoint sensitivity analysis allows for the retention of Jacobian matrices from transient analysis, thereby speeding up sensitivity analysis. However, Jacobian matrices across multiple timesteps are often so large that they cannot be stored in memory during the forward integration process, necessitating disk storage and incurring significant I/O overhead. To address this, we develop a memory-efficient sensitivity analysis method that utilizes data compression to minimize memory overhead during simulation and enhance analysis efficiency. Our compression method can efficiently compress the sparse tensor that contains the Jacobian matrices over time by exploiting the spatiotemporal characteristics of the data and circuit attributes. It also introduces a shared-indices technique, a cutting-edge spatiotemporal prediction model, and robust residual encoding. We evaluate our compression method on 7 datasets from real-world simulations and demonstrate that it can reduce memory requirements by more than 16x on average, which is significantly more efficient than other state-of-the-art compression techniques.

## 中文摘要

伴随灵敏度分析在现代集成电路设计与验证中至关重要，但其计算强度会随电路规模、目标函数数量以及时间点累积而显著增长。这种增长可能阻碍其更广泛的应用。瞬态分析中的前向积分与伴随灵敏度分析中的反向积分之间存在紧密联系，这使得可以保留来自瞬态分析的雅可比矩阵，从而加速灵敏度分析。然而，跨多个时间步的雅可比矩阵往往过于庞大，无法在前向积分过程中存储于内存中，因此必须存入磁盘，从而带来可观的 I/O 开销。为此，我们开发了一种内存高效的灵敏度分析方法，利用数据压缩来最小化仿真过程中的内存开销并提升分析效率。我们的压缩方法通过挖掘数据与电路属性的时空特性，能够高效压缩包含随时间变化的雅可比矩阵的稀疏张量。它还引入了共享索引技术、一种前沿的时空预测模型以及鲁棒的残差编码。我们在来自真实仿真的 7 个数据集上评估了该压缩方法，结果表明它平均可将内存需求降低 16x 以上，显著优于其他最先进的压缩技术。

## 英文关键词

Circuit simulation ; Adjoint Sensitivity ; Data compression ; Spatiotemporal Prediction ; Memory-Efficient Analysis

## 中文关键词

电路仿真；伴随灵敏度；数据压缩；时空预测；内存高效分析

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
