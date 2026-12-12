---
title: "SmartATPG: Learning-based Automatic Test Pattern Generation with Graph Convolutional Network and Reinforcement Learning"
description: "DAC 2024 · Advanced in Silicon Lifecycle Management & Test · SmartATPG：基于图卷积网络与强化学习的学习型自动测试图案生成"
tags:
  - "DAC2024"
  - "automatic test pattern generation"
  - "graph convolutional network"
  - "reinforcement learning"
---

# SmartATPG: Learning-based Automatic Test Pattern Generation with Graph Convolutional Network and Reinforcement Learning

**中文标题：** SmartATPG：基于图卷积网络与强化学习的学习型自动测试图案生成

**所属 Session：** [Advanced in Silicon Lifecycle Management & Test](index.md) · [DAC 2024](../index.md)

**作者：** Wenxing Li, Hongqin Lyu, Shengwen Liang, Tiancheng Wang, Huawei Li

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a296；[DOI](https://doi.org/10.1145/3649329.3656526)

## 英文摘要

Automatic test pattern generation (ATPG) is a critical technology in integrated circuit testing. It searches for effective test vectors to detect all possible faults in the circuit as entirely as possible, thereby ensuring chip yield and improving chip quality. However, the process of searching for test vectors is NP-complete. At the same time, the large amount of backtracking generated during the search for test vectors can directly affect the performance of ATPG. In this paper, a learning-based ATPG framework, SmartATPG, is proposed to search for high-quality test vectors, reduce the number of backtracking during the search process, and thereby improve the performance of ATPG. SmartATPG utilizes graph convolutional network (GCN) to fully extract circuit feature information and efficiently explore the ATPG search space through reinforcement learning (RL). Experimental results indicate that the proposed SmartATPG outperforms traditional and artificial neural network (ANN)-based heuristic strategies on most benchmark circuits.

## 中文摘要

自动测试图案生成（ATPG）是集成电路测试中的一项关键技术。它搜索有效的测试向量，以尽可能完整地检测电路中的所有潜在故障，从而保证芯片良率并提升芯片质量。然而，测试向量的搜索过程是 NP 完全的。同时，搜索测试向量过程中产生的大量回溯会直接影响 ATPG 的性能。本文提出了一种学习型 ATPG 框架 SmartATPG，用于搜索高质量的测试向量、减少搜索过程中的回溯次数，从而提升 ATPG 的性能。SmartATPG 利用图卷积网络（GCN）充分提取电路特征信息，并通过强化学习（RL）高效探索 ATPG 搜索空间。实验结果表明，所提出的 SmartATPG 在大多数基准电路上优于传统启发式策略和基于人工神经网络（ANN）的启发式策略。

## 英文关键词

automatic test pattern generation ; graph convolutional network ; reinforcement learning ; backtracking reduction ; circuit feature extraction

## 中文关键词

自动测试图案生成；图卷积网络；强化学习；回溯削减；电路特征提取

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
