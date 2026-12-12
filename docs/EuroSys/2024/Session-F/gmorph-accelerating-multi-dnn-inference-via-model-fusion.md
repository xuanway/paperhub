---
title: "GMorph: Accelerating Multi-DNN Inference via Model Fusion"
description: "EuroSys 2024 · Session F · GMorph：通过模型融合加速多 DNN 推理"
tags:
  - "EuroSys2024"
  - "machine learning inference"
  - "multi-task inference"
  - "deep learning systems"
---

# GMorph: Accelerating Multi-DNN Inference via Model Fusion

**中文标题：** GMorph：通过模型融合加速多 DNN 推理

**所属 Session：** [Session F](index.md) · [EuroSys 2024](../index.md)

**作者：** Qizheng Yang, Tianyi Yang, Mingcan Xiang, Lijun Zhang（University of Massachusetts Amherst）；Haoliang Wang（Adobe Research）；Marco Serafini, Hui Guan（University of Massachusetts Amherst）

**来源：** EuroSys 2024，pp. 505–523；[DOI](https://doi.org/10.1145/3627703.3650074)

## 英文摘要

AI-powered applications often involve multiple deep neural network (DNN)-based prediction tasks to support application-level functionalities. However, executing multi-DNNs can be challenging due to the high resource demands and computation costs that increase linearly with the number of DNNs. Multi-task learning (MTL) addresses this problem by designing a multi-task model that shares parameters across tasks based on a single backbone DNN. This paper explores an alternative approach called model fusion: rather than training a single multi-task model from scratch as MTL does, model fusion fuses multiple task-specific DNNs that are pre-trained separately and can have heterogeneous architectures into a single multi-task model. We materialize model fusion in a software framework called GMorph to accelerate multi-DNN inference while maintaining task accuracy. GMorph features three main technical contributions: graph mutations to fuse multi-DNNs into resource-efficient multi-task models, search-space sampling algorithms, and predictive filtering to reduce the high search costs. Our experiments show that GMorph can outperform MTL baselines and reduce the inference latency of multi-DNNs by 1.1-3× while meeting the target task accuracy.

## 中文摘要

由 AI 驱动的应用通常涉及多个基于深度神经网络（DNN）的预测任务，以支撑应用级的功能。然而，执行多个 DNN 可能颇具挑战，因为资源需求与计算成本会随 DNN 数量的增加而线性增长。多任务学习（MTL）通过基于单个骨干 DNN 设计一个在各任务之间共享参数的多任务模型来解决这一问题。本文探索一种称为模型融合的替代方法：与 MTL 那样从头训练单个多任务模型不同，模型融合将多个分别预训练、且可能具有异构架构的任务专用 DNN 融合成一个多任务模型。我们将模型融合落实为一个名为 GMorph 的软件框架，以在保持任务精度的同时加速多 DNN 推理。GMorph 有三项主要技术贡献：将多个 DNN 融合为资源高效的多任务模型的图变换、搜索空间采样算法，以及用于降低高昂搜索代价的预测性过滤。我们的实验表明，GMorph 能够优于 MTL 基线，并在满足目标任务精度的同时将多 DNN 的推理延迟降低 1.1–3×。

## 英文关键词

machine learning inference; multi-task inference; deep learning systems

## 中文关键词

机器学习推理；多任务推理；深度学习系统

[返回 Session F](index.md) · [EuroSys 2024 主页](../index.md)
