---
title: "SGM-PINN: Sampling Graphical Models for Faster Training of Physics-Informed Neural Networks"
description: "DAC 2024 · AI Efficiency From Far Memory to Cross-Platform Performance · SGM-PINN：面向物理信息神经网络更快训练的采样图模型"
tags:
  - "DAC2024"
  - "physics-informed neural networks"
  - "importance sampling"
  - "probabilistic graphical model"
---

# SGM-PINN: Sampling Graphical Models for Faster Training of Physics-Informed Neural Networks

**中文标题：** SGM-PINN：面向物理信息神经网络更快训练的采样图模型

**所属 Session：** [AI Efficiency From Far Memory to Cross-Platform Performance](index.md) · [DAC 2024](../index.md)

**作者：** John Anticev, Ali Aghdaei, Wuxinlin Cheng, Zhuo Feng

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a277；[DOI](https://doi.org/10.1145/3649329.3656521)

## 英文摘要

SGM-PINN is a graph-based importance sampling framework to improve the training efficacy of Physics-Informed Neural Networks (PINNs) on parameterized problems. By applying a graph decomposition scheme to an undirected Probabilistic Graphical Model (PGM) built from the training dataset, our method generates node clusters encoding conditional dependence between training samples. Biasing sampling towards more important clusters allows smaller mini-batches and training datasets, improving training speed and accuracy. We additionally fuse an efficient robustness metric with residual losses to determine regions requiring additional sampling. Experiments demonstrate the advantages of the proposed framework, achieving 3× faster convergence compared to prior state-ofthe-art sampling methods.

## 中文摘要

SGM-PINN 是一个基于图的重要性采样框架，用于提升物理信息神经网络（PINN）在参数化问题上的训练有效性。通过对由训练数据集构建的无向概率图模型（PGM）施加图分解方案，我们的方法生成编码训练样本之间条件依赖关系的节点簇。将采样偏向更重要的簇，可以使用更小的微批次和训练数据集，从而提升训练速度和精度。我们还融合了一个高效的鲁棒性度量与残差损失，以确定需要额外采样的区域。实验证明了所提出框架的优势，相较此前最先进的采样方法实现了 3× 的收敛加速。

## 英文关键词

physics-informed neural networks ; importance sampling ; probabilistic graphical model ; graph decomposition ; convergence speedup

## 中文关键词

物理信息神经网络；重要性采样；概率图模型；图分解；收敛加速

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
