---
title: "Disentangle, Align and Generalize: Learning A Timing Predictor from Different Technology Nodes"
description: "DAC 2024 · Racing Against Time: Innovations in Timing · 解耦、对齐与泛化：从不同工艺节点学习时序预测器"
tags:
  - "DAC2024"
  - "timing prediction"
  - "transfer learning"
  - "technology nodes"
---

# Disentangle, Align and Generalize: Learning A Timing Predictor from Different Technology Nodes

**中文标题：** 解耦、对齐与泛化：从不同工艺节点学习时序预测器

**所属 Session：** [Racing Against Time: Innovations in Timing](index.md) · [DAC 2024](../index.md)

**作者：** Xinyun Zhang, Binwu Zhu, Fangzhou Liu, Ziyi Wang, Peng Xu, Hong Xu, Bei Yu

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a133；[DOI](https://doi.org/10.1145/3649329.3656251)

## 英文摘要

In VLSI design, accurate pre-routing timing prediction is paramount. Traditional machine learning-based methods require extensive data, posing challenges for advanced technology nodes due to the time-consuming data preparation. To mitigate this issue, we propose a novel transfer learning framework that uses data from previous nodes for learning on the target node. Our method initially disentangles and aligns timing path features across different nodes, then predicts each path's arrival time employing a Bayesian-based model capable of handling highly variable arrival time and generalizing to new designs. Experimental results on transfer learning from 130𝑛𝑚 to 7𝑛𝑚 nodes validate our method's effectiveness.

## 中文摘要

在 VLSI 设计中，准确的布线前时序预测至关重要。传统基于机器学习的方法需要大量数据，而先进工艺节点的数据准备耗时，因而面临挑战。为缓解这一问题，我们提出一种新颖的迁移学习框架，利用先前节点的数据在目标节点上进行学习。我们的方法首先对不同节点间的时序路径特征进行解耦与对齐，然后采用一个能够处理高度可变到达时间并泛化到新设计的基于贝叶斯的模型，预测每条路径的到达时间。从 130nm 到 7nm 节点的迁移学习实验验证了我们方法的有效性。

## 英文关键词

timing prediction ; transfer learning ; technology nodes ; feature alignment ; arrival time

## 中文关键词

时序预测；迁移学习；工艺节点；特征对齐；到达时间

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
