---
title: "LazyDP: Co-Designing Algorithm-Software for Scalable Training of Differentially Private Recommendation Models"
description: "ASPLOS 2024 · Session 11A · LazyDP：面向差分隐私推荐模型可扩展训练的算法—软件协同设计"
tags:
  - "ASPLOS2024"
  - "differential privacy"
  - "recommender systems"
  - "DP-SGD"
---

# LazyDP: Co-Designing Algorithm-Software for Scalable Training of Differentially Private Recommendation Models

**中文标题：** LazyDP：面向差分隐私推荐模型可扩展训练的算法—软件协同设计

**所属 Session：** [Session 11A](index.md) · [ASPLOS 2024](../index.md)

**作者：** Juntaek Lim, Youngeun Kwon, Ranggi Hwang, Kiwan Maeng, Edward Suh, Minsoo Rhu

**来源：** ASPLOS 2024 第 2 卷，pp. 616–630；[DOI](https://doi.org/10.1145/3620665.3640384)

## 英文摘要

Differential privacy (DP) is widely being employed in the industry as a practical standard for privacy protection. While private training of computer vision or natural language processing applications has been studied extensively, the computational challenges of training of recommender systems (RecSys) with DP have not been explored. In this work, we first present our detailed characterization of private RecSys training using DP-SGD, root-causing its several performance bottlenecks. Specifically, we identify DP-SGD’s noise sampling and noisy gradient update stage to suffer from a severe compute and memory bandwidth limitation, respectively, causing significant performance overhead in training private RecSys. Based on these findings, we propose LazyDP, an algorithm-software co-design that addresses the compute and memory challenges of training RecSys with DP-SGD. Compared to a state-of-the-art DP-SGD training system, we demonstrate that LazyDP provides an average 119× training throughput improvement while also ensuring mathematically equivalent, differentially private RecSys models to be trained.

## 中文摘要

差分隐私（DP）作为隐私保护的实用标准，正在工业界被广泛采用。虽然计算机视觉或自然语言处理应用的隐私训练已被广泛研究，但用 DP 训练推荐系统（RecSys）的计算挑战尚未被探索。在本工作中，我们首先给出使用 DP-SGD 进行隐私 RecSys 训练的详细刻画，定位其若干性能瓶颈的根本原因。具体而言，我们指出 DP-SGD 的噪声采样阶段与含噪梯度更新阶段分别受制于严重的计算能力限制与内存带宽限制，从而导致隐私 RecSys 训练中出现显著性能开销。基于这些发现，我们提出 LazyDP，一种算法—软件协同设计，用以应对用 DP-SGD 训练 RecSys 时的计算与内存挑战。与最先进的 DP-SGD 训练系统相比，我们证明 LazyDP 平均带来 119× 的训练吞吐提升，同时确保所训练出的差分隐私 RecSys 模型在数学上等价。

## 英文关键词

differential privacy ; recommender systems ; DP-SGD ; noise sampling ; noisy gradient update

## 中文关键词

差分隐私；推荐系统；DP-SGD；噪声采样；含噪梯度更新

[返回 Session 11A](index.md) · [ASPLOS 2024 主页](../index.md)