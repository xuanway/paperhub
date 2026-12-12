---
title: "Arbitrary-size Multi-layer OARSMT RL Router Trained with Combinatorial Monte-Carlo Tree Search"
description: "DAC 2024 · On the Right Path: Navigating the Maze of Routing and Clock Tree Synthesis! · 以组合蒙特卡洛树搜索训练的任意尺寸多层 OARSMT 强化学习布线器"
tags:
  - "DAC2024"
  - "OARSMT"
  - "reinforcement learning router"
  - "combinatorial Monte-Carlo tree search"
---

# Arbitrary-size Multi-layer OARSMT RL Router Trained with Combinatorial Monte-Carlo Tree Search

**中文标题：** 以组合蒙特卡洛树搜索训练的任意尺寸多层 OARSMT 强化学习布线器

**所属 Session：** [On the Right Path: Navigating the Maze of Routing and Clock Tree Synthesis!](index.md) · [DAC 2024](../index.md)

**作者：** Liang-Ting Chen, Hung-Ru Kuo, Yih-Lang Li, Mango C.-T. Chao

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a218；[DOI](https://doi.org/10.1145/3649329.3656500)

## 英文摘要

This paper presents a novel reinforcement-learning-trained router for building a multi-layer obstacle-avoiding rectilinear Steiner minimum tree (OARSMT). The router is trained by our proposed combinatorial MonteCarlo tree search to select a proper set of Steiner points for OARSMT with only one inference. By using a Hanan-grid graph as the input and a 3D U-Net as the network architecture, the router can handle layouts with any dimensions and any routing costs between grids. The experiments on both random cases and public benchmarks demonstrate that our router can significantly outperform previous algorithmic routers and other RL routers using Alpha-Go-like or PPO-based training.

## 中文摘要

本文提出一种新颖的、经强化学习训练的布线器，用于构建多层避障直角斯坦纳最小树（OARSMT）。该布线器由我们提出的组合蒙特卡洛树搜索训练，以仅一次推断为 OARSMT 选取一组合适的斯坦纳点。通过使用 Hanan 网格图作为输入，并以 3D U-Net 作为网络架构，该布线器能够处理具有任意尺寸以及网格间任意布线代价的版图。在随机案例和公开基准上的实验表明，我们的布线器能够显著优于以往的算法布线器，以及使用类 Alpha-Go 或基于 PPO 训练的其他强化学习布线器。

## 英文关键词

OARSMT ; reinforcement learning router ; combinatorial Monte-Carlo tree search ; 3D U-Net ; Hanan-grid graph

## 中文关键词

OARSMT；强化学习布线器；组合蒙特卡洛树搜索；3D U-Net；Hanan 网格图

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
