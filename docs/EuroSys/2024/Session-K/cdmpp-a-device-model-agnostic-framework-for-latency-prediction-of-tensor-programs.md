---
title: "CDMPP: A Device-Model Agnostic Framework for Latency Prediction of Tensor Programs"
description: "EuroSys 2024 · Session K · CDMPP：面向张量程序延迟预测的设备与模型无关框架"
tags:
  - "EuroSys2024"
  - "Tensor program latency prediction"
  - "Deep neural networks"
  - "Cross-device prediction"
---

# CDMPP: A Device-Model Agnostic Framework for Latency Prediction of Tensor Programs

**中文标题：** CDMPP：面向张量程序延迟预测的设备与模型无关框架

**所属 Session：** [Session K](index.md) · [EuroSys 2024](../index.md)

**作者：** Hanpeng Hu, Junwei Su, Juntao Zhao（The University of Hong Kong）；Yanghua Peng, Yibo Zhu, Haibin Lin（ByteDance Inc）；Chuan Wu（The University of Hong Kong）

**来源：** EuroSys 2024，pp. 1054–1074；[DOI](https://doi.org/10.1145/3627703.3629572)

## 英文摘要

Deep Neural Networks (DNNs) have shown excellent performance in a wide range of machine learning applications. Knowing the latency of running a DNN model or tensor program on a specific device is useful in various tasks, such as DNN graph- or tensor-level optimization and device selection. Considering the large space of DNN models and devices that impedes direct profiling of all combinations, recent efforts focus on building a predictor to model the performance of DNN models on different devices. However, none of the existing attempts have achieved a cost model that can accurately predict the performance of various tensor programs while supporting both training and inference accelerators. We propose CDMPP, an efficient tensor program latency prediction framework for both cross-model and cross-device prediction. We design an informative but efficient representation of tensor programs, called compact ASTs, and a pre-order-based positional encoding method, to capture the internal structure of tensor programs. We develop a domain-adaption-inspired method to learn domain invariant representations and devise a KMeans-based sampling algorithm, for the predictor to learn from different domains (i.e., different DNN operators and devices). Our extensive experiments on a diverse range of DNN models and devices demonstrate that CDMPP significantly outperforms state-of-the-art baselines with 14.03% and 10.85% prediction error for cross-model and cross-device prediction, respectively, and one order of magnitude higher training efficiency. The implementation and the expanded dataset are available at https://github.com/joapolarbear/cdmpp.

## 中文摘要

深度神经网络（DNN）在广泛的机器学习应用中展现出优异的性能。了解在特定设备上运行某个 DNN 模型或张量程序所需的延迟，对许多任务都很有用，例如 DNN 的图层或张量层优化以及设备选择。考虑到 DNN 模型与设备所构成的空间极其巨大，无法直接对所有组合进行性能剖析，近期的工作转而构建预测器，来对不同设备上 DNN 模型的性能进行建模。然而，现有尝试都没有得到一个既能够准确预测各种张量程序的性能、又同时支持训练和推理加速器的代价模型。我们提出 CDMPP，一个高效的张量程序延迟预测框架，同时支持跨模型预测与跨设备预测。我们设计了一种信息丰富且高效的张量程序表示，称为紧凑抽象语法树（compact AST），以及一种基于前序遍历的位置编码方法，用来捕捉张量程序的内部结构。我们开发了一种受领域自适应启发的方法来学习领域不变表示，并设计了一种基于 KMeans 的采样算法，使预测器能够从不同领域（即不同的 DNN 算子与设备）中学习。我们在种类繁多的 DNN 模型与设备上进行的大量实验表明，CDMPP 显著优于最先进的基线，其跨模型预测与跨设备预测的预测误差分别为 14.03% 与 10.85%，并且训练效率高出一个数量级。实现代码与扩充后的数据集见 https://github.com/joapolarbear/cdmpp 。

## 英文关键词

Tensor program latency prediction; Deep neural networks; Cross-device prediction; Cost model; Domain adaptation

## 中文关键词

张量程序延迟预测；深度神经网络；跨设备预测；代价模型；领域自适应

> 原论文未提供 Keywords 字段，以上 5 个关键词依摘要内容选取。

## 代码与研究制品

- 代码仓库：[https://github.com/joapolarbear/cdmpp](https://github.com/joapolarbear/cdmpp)

以上入口来自论文正文或 Artifact 附录。

[返回 Session K](index.md) · [EuroSys 2024 主页](../index.md)
