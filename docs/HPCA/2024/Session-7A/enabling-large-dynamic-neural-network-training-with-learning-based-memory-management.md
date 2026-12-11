---
title: "Enabling Large Dynamic Neural Network Training with Learning-based Memory Management"
description: "HPCA 2024 · Distributed DNN & Training"
tags:
  - "HPCA2024"
  - "Distributed DNN & Training"
---

# Enabling Large Dynamic Neural Network Training with Learning-based Memory Management

**作者：** Jie Ren（William & Mary）；Dong Xu, Shuangyan Yang, Dong Li（University of California, Merced）；Jiacheng Zhao, Zhicheng Li, Chenxi Wang（University of Chinese Academy of Sciences）；Christian Navasca, Harry Xu（University of California, Los Angeles）

**会议：** HPCA 2024，pp. 788–802；[DOI](https://doi.org/10.1109/HPCA57654.2024.00066)

---

## 中文标题

以基于学习的内存管理支撑大规模动态神经网络训练

## 英文摘要

Dynamic neural network (DyNN) enables high computational efficiency and strong representation capability. However, training DyNN can face a memory capacity problem because of increasing model size or limited GPU memory capacity. Managing tensors to save GPU memory is challenging, because of the dynamic structure of DyNN. We present DyNN-Offload, a memory management system to train DyNN. DyNN-Offload uses a learned approach (using a neural network called the pilot model) to increase predictability of tensor accesses to facilitate memory management. The key of DyNN-Offload is to enable fast inference of the pilot model in order to reduce its performance overhead, while providing high inference (or prediction) accuracy. DyNN-Offload reduces input feature space and model complexity of the pilot model based on a new representation of DyNN; DyNN-Offload converts the hard problem of making prediction for individual operators into a simpler problem of making prediction for a group of operators in DyNN. DyNN-Offload enables 8× larger DyNN training on a single GPU compared with using PyTorch alone (unprecedented with any existing solution). Evaluating with AlphaFold (a production-level, large-scale DyNN), we show that DyNN-Offload outperforms unified virtual memory (UVM) and dynamic tensor rematerialization (DTR), the most advanced solutions to save GPU memory for DyNN, by 3× and 2.1× respectively in terms of maximum batch size.

## 中文摘要

动态神经网络（DyNN）兼具高计算效率与强表示能力。然而，由于模型规模增大或 GPU 内存容量有限，训练 DyNN 会面临内存容量问题。由于 DyNN 的动态结构，通过管理张量来节省 GPU 内存颇具挑战。我们提出 DyNN-Offload——一个用于训练 DyNN 的内存管理系统。DyNN-Offload 采用学习式方法（使用一个称为 pilot model 的神经网络）提升张量访问的可预测性，以支撑内存管理。其关键在于使 pilot model 能够快速推理，从而降低其性能开销、同时保持较高的推理（预测）精度。DyNN-Offload 基于一种新的 DyNN 表示，缩减了 pilot model 的输入特征空间与模型复杂度；它把"为单个算子做预测"这一难题转化为"为 DyNN 中一组算子做预测"这一更简单的问题。相比仅使用 PyTorch，DyNN-Offload 在单块 GPU 上可支撑大 8× 的 DyNN 训练（这是现有任何方案都未达到的）。在以 AlphaFold（产线级大规模 DyNN）进行评估时，我们表明 DyNN-Offload 在最大批尺寸方面分别比统一虚拟内存（UVM）与动态张量重算（DTR）——两种为 DyNN 节省 GPU 内存的最先进方案——优 3× 与 2.1×。

## 英文关键词

Memory Management; Dynamic Neural Network; Neural Network Training

## 中文关键词

内存管理；动态神经网络；神经网络训练

[返回 Session 7A](index.md) · [HPCA 2024 主页](../index.md)
