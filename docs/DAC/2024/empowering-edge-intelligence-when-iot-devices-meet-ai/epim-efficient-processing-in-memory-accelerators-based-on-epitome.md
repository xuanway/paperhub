---
title: "EPIM: Efficient Processing-In-Memory Accelerators based on Epitome"
description: "DAC 2024 · Empowering Edge Intelligence: When IoT Devices Meet AI · EPIM：基于 Epitome 的高效存内计算（PIM）加速器"
tags:
  - "DAC2024"
  - "processing-in-memory accelerator"
  - "convolutional neural network"
  - "epitome neural operator"
---

# EPIM: Efficient Processing-In-Memory Accelerators based on Epitome

**中文标题：** EPIM：基于 Epitome 的高效存内计算（PIM）加速器

**所属 Session：** [Empowering Edge Intelligence: When IoT Devices Meet AI](index.md) · [DAC 2024](../index.md)

**作者：** Chenyu Wang, Zhen Dong, Daquan Zhou, Zhenhua Zhu, Yu Wang, Jiashi Feng, Kurt Keutzer

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a12；[DOI](https://doi.org/10.1145/3649329.3657377)

## 英文摘要

The utilization of large-scale neural networks on Processing-In-Memory (PIM) accelerators encounters challenges due to constrained on-chip memory capacity. To tackle this issue, current works explore model compression algorithms to reduce the size of Convolutional Neural Networks (CNNs). Most of these algorithms either aim to represent neural operators with reduced-size parameters (e.g., quantization) or search for the best combinations of neural operators (e.g., neural architecture search). Designing neural operators to align with PIM accelerators' specifications is an area that warrants further study. In this paper, we introduce the Epitome, a lightweight neural operator offering convolution-like functionality, to craft memory-efficient CNN operators for PIM accelerators (EPIM). On the software side, we evaluate epitomes' latency and energy on PIM accelerators and introduce a PIM-aware layer-wise design method to enhance their hardware efficiency. We apply epitome-aware quantization to further reduce the size of epitomes. On the hardware side, we modify the datapath of current PIM accelerators to accommodate epitomes and implement a feature map reuse technique to reduce computation cost. Experimental results reveal that our 3-bit quantized EPIM-ResNet50 attains 71.59% top-1 accuracy on ImageNet, reducing crossbar areas by 30.65×. EPIM surpasses the state-of-the-art pruning methods on PIM.

## 中文摘要

在存内计算（PIM）加速器上使用大规模神经网络会遇到片上存储容量受限的挑战。为解决该问题，当前工作探索模型压缩算法以减小卷积神经网络（CNN）的规模。这些算法大多要么旨在用缩减尺寸的参数表示神经算子（如量化），要么搜索神经算子的最佳组合（如神经架构搜索）。设计与 PIM 加速器规格相匹配的神经算子是一个值得进一步研究的领域。本文引入 Epitome，一种提供类卷积功能的轻量神经算子，用于为 PIM 加速器构造内存高效的 CNN 算子（EPIM）。在软件方面，我们评估 Epitome 在 PIM 加速器上的延迟和能耗，并提出一种 PIM 感知的逐层设计方法以提升其硬件效率。我们应用 Epitome 感知量化以进一步减小 Epitome 的尺寸。在硬件方面，我们修改现有 PIM 加速器的数据通路以适配 Epitome，并实现特征图复用技术以降低计算成本。实验结果表明，我们的 3-bit 量化 EPIM-ResNet50 在 ImageNet 上达到 71.59% 的 top-1 准确率，并将交叉阵列面积减少 30.65×。EPIM 超越了 PIM 上最先进的剪枝方法。

## 英文关键词

processing-in-memory accelerator ; convolutional neural network ; epitome neural operator ; epitome-aware quantization ; feature map reuse

## 中文关键词

存内计算加速器；卷积神经网络；Epitome 神经算子；Epitome 感知量化；特征图复用

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
