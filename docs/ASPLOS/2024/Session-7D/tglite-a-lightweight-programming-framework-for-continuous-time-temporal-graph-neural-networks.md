---
title: "TGLite: A Lightweight Programming Framework for Continuous-Time Temporal Graph Neural Networks"
description: "ASPLOS 2024 · Session 7D · TGLite：面向连续时间时序图神经网络的轻量级编程框架"
tags:
  - "ASPLOS2024"
  - "Temporal Graph Neural Networks"
  - "Dynamic Graphs"
  - "Programming Framework"
---

# TGLite: A Lightweight Programming Framework for Continuous-Time Temporal Graph Neural Networks

**中文标题：** TGLite：面向连续时间时序图神经网络的轻量级编程框架

**所属 Session：** [Session 7D](index.md) · [ASPLOS 2024](../index.md)

**作者：** Yufeng Wang, Charith Mendis

**来源：** ASPLOS 2024 第 2 卷，pp. 1183–1199；[DOI](https://doi.org/10.1145/3620665.3640414)

## 英文摘要

In recent years, Temporal Graph Neural Networks (TGNNs) have achieved great success in learning tasks for graphs that change over time. These dynamic/temporal graphs represent topology changes as either discrete static graph snapshots (called DTDGs), or a continuous stream of timestamped edges (called CTDGs). Because continuous-time graphs have richer time information, it will be crucial to have abstractions for programming CTDG-based models so that practitioners can easily explore new designs and optimizations in this space. A few recent frameworks have been proposed for programming and accelerating TGNN models, but these either do not support continuous-time graphs, lack easy composability, and/or do not facilitate CTDG-specific optimizations. In this paper, we propose a lightweight framework called TGLite to fill this apparent gap in the status quo. It provides abstractions that serve as composable building blocks for implementing TGNN models for CTDGs. It introduces a novel TBlock representation for capturing message-flow dependencies between nodes, with explicit support for temporal-related attributes, which is well-suited for common TGNN computation patterns. TBlocks serve as a central representation on which many different operators can be defined, such as temporal neighborhood sampling, scatter/segmented computations, as well as optimizations tailored to CTDGs. We use TGLite to implement four existing TGNN models. Compared to the TGL framework, TGLite is able to accelerate runtime performance of training (1.06 − 3.43×) and inference (1.09 − 4.65×) of these models on V100 and A100 GPUs across different experimental settings. Notably, when scaling to larger datasets, TGL runs out-of-memory in some cases on the V100 while TGLite is able to run successfully.

## 中文摘要

近年来，时序图神经网络（TGNN）在随时间变化的图的学习任务中取得了巨大成功。这些动态/时序图将拓扑变化表示为离散的静态图快照（称为 DTDG），或表示为连续的带时间戳边流（称为 CTDG）。由于连续时间图具有更丰富的时间信息，为基于 CTDG 的模型提供编程抽象至关重要，这样从业者才能轻松探索这一领域的新设计与优化。近期已有一些框架被提出用于 TGNN 模型的编程与加速，但它们要么不支持连续时间图，要么缺乏易于组合性，要么不利于针对 CTDG 的特定优化。本文提出一个名为 TGLite 的轻量级框架，以填补现状中这一明显的空白。它提供的抽象可作为实现面向 CTDG 的 TGNN 模型的可组合构建块。它引入一种新颖的 TBlock 表示，用于捕获节点之间的消息流依赖，并显式支持与时间相关的属性，非常适合常见的 TGNN 计算模式。TBlock 作为核心表示，可在其上定义许多不同的算子，例如时间邻域采样、scatter/分段计算，以及针对 CTDG 定制的优化。我们使用 TGLite 实现了四个现有 TGNN 模型。与 TGL 框架相比，在不同实验设置下，TGLite 在 V100 和 A100 GPU 上将这些模型的训练（1.06 − 3.43×）与推理（1.09 − 4.65×）的运行时性能加速。值得注意的是，当扩展到更大的数据集时，TGL 在 V100 上的某些情况下会出现内存不足，而 TGLite 能够成功运行。

## 英文关键词

Temporal Graph Neural Networks ; Dynamic Graphs ; Programming Framework ; Data Abstractions

## 中文关键词

时序图神经网络；动态图；编程框架；数据抽象

[返回 Session 7D](index.md) · [ASPLOS 2024 主页](../index.md)