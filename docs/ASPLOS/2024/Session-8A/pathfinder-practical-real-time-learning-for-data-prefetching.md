---
title: "PATHFINDER: Practical Real-Time Learning for Data Prefetching"
description: "ASPLOS 2024 · Session 8A · PATHFINDER：面向数据预取的实用实时学习"
tags:
  - "ASPLOS2024"
  - "data prefetching"
  - "spiking neural networks"
  - "STDP"
---

# PATHFINDER: Practical Real-Time Learning for Data Prefetching

**中文标题：** PATHFINDER：面向数据预取的实用实时学习

**所属 Session：** [Session 8A](index.md) · [ASPLOS 2024](../index.md)

**作者：** Lin Jia, James Patrick Mcmahon, Sumanth Gudaparthi, Shreyas Singh, Rajeev Balasubramonian

**来源：** ASPLOS 2024 第 3 卷，pp. 785–800；[DOI](https://doi.org/10.1145/3620666.3651332)

## 英文摘要

Data prefetching is vital in high-performance processors and a large body of research has introduced a number of different approaches for accurate prefetching: stride detection, address correlating prefetchers, delta pattern detection, irregular pattern detection, etc. Most recently, a few works have leveraged advances in machine learning and deep neural networks to design prefetchers. These neural-inspired prefetchers observe data access patterns and develop a trained model that can then make accurate predictions for future accesses. A significant impediment to the success of these prefetchers is their high implementation cost, for both inference and training. These models cannot be trained in real-time, i.e., they have to be trained beforehand with a large benchmark suite. This results in a large model (that increases the overhead for inference), and the model can only successfully predict patterns that are similar to patterns in the training set. In this work, we explore the potential of using spiking neural networks to learn and predict data access patterns, and specifically address deltas. While prior work has leaned on the recent success of trained artificial neural networks, we hypothesize that spiking neural networks are a better fit for real-time data prefetching. Spiking neural networks rely on the STDP algorithm to learn while performing inference – it is a low-cost and local learning algorithm that can quickly observe and react to the current stream of accesses. It is therefore possible to achieve high accuracy on previously unseen access patterns with a relatively small spiking neural network. This paper makes the case that spiking neurons and STDP offer a complexity-effective approach to leverage machine learning for data prefetching. We show that the proposed Pathfinder prefetcher is competitive with other state-of-the-art prefetchers on a range of benchmarks. Pathfinder can be implemented at 0.5 W and an area footprint of only 0.23 mm2 (12 nm technology). This work shows that neural-inspired prefetching can be both practical and capable of high performance, but more innovations in SNN/STDP prefetch algorithms are required to fully maximize their potential.

## 中文摘要

数据预取对高性能处理器至关重要，大量研究已经提出了多种实现精确预取的方法：步长检测、地址关联预取器、delta 模式检测、不规则模式检测等。最近，一些工作利用机器学习和深度神经网络的进展来设计预取器。这些受神经启发的预取器观察数据访问模式并训练出模型，从而能够对未来访问做出准确预测。阻碍这类预取器取得成功的一个重要因素是其高昂的实现成本，包括推理与训练两方面。这些模型无法实时训练，即必须事先使用大型基准套件进行训练。这导致模型规模庞大（增加了推理开销），并且模型只能成功预测与训练集中模式相似的访问模式。在本工作中，我们探索使用脉冲神经网络（spiking neural networks）学习和预测数据访问模式、特别是处理 delta 的潜力。尽管先前工作借助了训练型人工神经网络近来的成功，我们假设脉冲神经网络更适合实时数据预取。脉冲神经网络依靠 STDP 算法在推理的同时进行学习——这是一种低成本、局部化的学习算法，能快速观察并响应当前的访问流。因此，用相对较小的脉冲神经网络就有可能对先前未见过的访问模式取得较高准确率。本文论证脉冲神经元与 STDP 为利用机器学习进行数据预取提供了一种复杂度有效的途径。我们表明所提出的 Pathfinder 预取器在一系列基准上与其他最先进预取器具有竞争力。Pathfinder 可以 0.5 W 的功耗和仅 0.23 mm2 的面积（12 nm 工艺）实现。本工作表明，受神经启发的预取既可以实用又能达到高性能，但要在 SNN/STDP 预取算法上做更多创新才能充分挖掘其潜力。

## 英文关键词

data prefetching ; spiking neural networks ; STDP ; real-time learning ; hardware prefetcher

## 中文关键词

数据预取；脉冲神经网络；STDP；实时学习；硬件预取器

[返回 Session 8A](index.md) · [ASPLOS 2024 主页](../index.md)