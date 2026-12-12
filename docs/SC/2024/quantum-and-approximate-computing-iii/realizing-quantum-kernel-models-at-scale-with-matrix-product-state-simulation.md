---
title: "Realizing Quantum Kernel Models at Scale with Matrix Product State Simulation"
description: "SC 2024 · Quantum and Approximate Computing III · 基于矩阵乘积态模拟实现大规模量子核模型"
tags:
  - "SC2024"
  - "Post-Moore Computing"
  - "Quantum Computing"
---

# Realizing Quantum Kernel Models at Scale with Matrix Product State Simulation

**中文标题：** 基于矩阵乘积态模拟实现大规模量子核模型

**所属 Session：** [Quantum and Approximate Computing III](index.md) · [SC 2024](../index.md)

**作者：** Mekena Metcalf, Pablo Andrés-Martínez, Nathan Fitzpatrick

**来源：** SC 2024，pp. 1261–1280；[DOI](https://doi.org/10.1109/SC41406.2024.00086)

## 英文摘要

Data representation in quantum state space offers an alternative function space for machine learning tasks. However, benchmarking these algorithms at a practical scale has been limited by ineffective simulation methods. We develop a quantum kernel framework using a Matrix Product State (MPS) simulator and employ it to perform a classification task with 165 features and 6400 training data points, well beyond the scale of any prior work. We make use of a circuit ansatz on a linear chain of qubits with increasing interaction distance between qubits. We assess the MPS simulator performance on CPUs and GPUs and, by systematically increasing the qubit interaction distance, we identify a crossover point beyond which the GPU implementation runs faster. We show that quantum kernel model performance improves as the feature dimension and training data increases, which is the first evidence of quantum model performance at scale.

## 中文摘要

量子态空间中的数据表示为机器学习任务提供了另一种函数空间。然而，在实际规模上对这些算法进行基准测试一直受限于低效的模拟方法。我们开发了一个使用矩阵乘积态（MPS）模拟器的量子核框架，并用它执行了一个包含 165 个特征和 6400 个训练数据点的分类任务，远超以往任何工作的规模。我们采用了一个在量子比特线性链上、且量子比特之间相互作用距离逐渐增大的线路拟设（ansatz）。我们评估了 MPS 模拟器在 CPU 和 GPU 上的性能，并通过系统地增大量子比特间的相互作用距离，确定了一个交叉点，超过该点后 GPU 实现运行得更快。我们表明，量子核模型的性能随着特征维度和训练数据的增加而提升，这是量子模型在实际规模下性能表现的首个证据。

## 中文关键词

量子核方法；矩阵乘积态模拟；量子机器学习；GPU 加速；可扩展基准测试

[返回 Quantum and Approximate Computing III](index.md) · [SC 2024 主页](../index.md)
