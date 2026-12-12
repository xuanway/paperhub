---
title: "NeuroFlux: Memory-Efficient CNN Training Using Adaptive Local Learning"
description: "EuroSys 2024 · Session K · NeuroFlux：使用自适应局部学习的内存高效 CNN 训练"
tags:
  - "EuroSys2024"
  - "CNN training"
  - "Memory efficient training"
  - "Local learning"
---

# NeuroFlux: Memory-Efficient CNN Training Using Adaptive Local Learning

**中文标题：** NeuroFlux：使用自适应局部学习的内存高效 CNN 训练

**所属 Session：** [Session K](index.md) · [EuroSys 2024](../index.md)

**作者：** Dhananjay Saikumar, Blesson Varghese（University of St Andrews）

**来源：** EuroSys 2024，pp. 999–1015；[DOI](https://doi.org/10.1145/3627703.3650067)

## 英文摘要

Efficient on-device Convolutional Neural Network (CNN) training in resource-constrained mobile and edge environments is an open challenge. Backpropagation is the standard approach adopted, but it is GPU memory intensive due to its strong inter-layer dependencies that demand intermediate activations across the entire CNN model to be retained in GPU memory. This necessitates smaller batch sizes to make training possible within the available GPU memory budget, but in turn, results in substantially high and impractical training time. We introduce NeuroFlux, a novel CNN training system tailored for memory-constrained scenarios. We develop two novel opportunities: firstly, adaptive auxiliary networks that employ a variable number of filters to reduce GPU memory usage, and secondly, block-specific adaptive batch sizes, which not only cater to the GPU memory constraints but also accelerate the training process. NeuroFlux segments a CNN into blocks based on GPU memory usage and further attaches an auxiliary network to each layer in these blocks. This disrupts the typical layer dependencies under a new training paradigm - 'adaptive local learning'. Moreover, NeuroFlux adeptly caches intermediate activations, eliminating redundant forward passes over previously trained blocks, further accelerating the training process. The results are twofold when compared to Backpropagation: on various hardware platforms, NeuroFlux demonstrates training speed-ups of 2.3× to 6.1× under stringent GPU memory budgets, and NeuroFlux generates streamlined models that have 10.9× to 29.4× fewer parameters.

## 中文摘要

在资源受限的移动与边缘环境中，高效地在设备上训练卷积神经网络（CNN）仍是一个尚未解决的挑战。反向传播是当前采用的标准方法，但由于其强烈的层间依赖关系，要求整个 CNN 模型中每一层的中间激活值都必须保留在 GPU 内存中，因此它对 GPU 内存的消耗非常大。这就迫使人们采用更小的批量大小，才能在可用的 GPU 内存预算内完成训练，但这又使得训练时间变得极其漫长而不切实际。我们提出 NeuroFlux，一种面向内存受限场景设计的新型 CNN 训练系统。我们开发了两个新颖的机会：第一，使用可变数量滤波器的自适应辅助网络，以降低 GPU 内存占用；第二，块特定的自适应批量大小，它不仅能够满足 GPU 内存约束，还能加速训练过程。NeuroFlux 依据 GPU 内存使用情况把 CNN 划分为若干块，并在这些块的每一层上附加一个辅助网络。这以一种新的训练范式——「自适应局部学习」——打破了典型的层间依赖关系。此外，NeuroFlux 巧妙地缓存中间激活值，消除了对已训练块的冗余前向传播，进一步加速了训练过程。与反向传播相比，结果体现在两个方面：在各种硬件平台上，NeuroFlux 在严苛的 GPU 内存预算下实现了 2.3× 到 6.1× 的训练加速；并且 NeuroFlux 生成的精简模型参数量减少了 10.9× 到 29.4×。

## 英文关键词

CNN training; Memory efficient training; Local learning; Edge computing

## 中文关键词

CNN 训练；内存高效训练；局部学习；边缘计算

[返回 Session K](index.md) · [EuroSys 2024 主页](../index.md)
