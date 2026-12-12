---
title: "Exploring Efficient Partial Differential Equation Solution using Speed Galerkin Transformer"
description: "SC 2024 · Efficient Transformers · 探索使用 Speed Galerkin Transformer 的高效偏微分方程求解"
tags:
  - "SC2024"
  - "Accelerators"
  - "Algorithms"
  - "Artificial Intelligence/Machine Learning"
---

# Exploring Efficient Partial Differential Equation Solution using Speed Galerkin Transformer

**中文标题：** 探索使用 Speed Galerkin Transformer 的高效偏微分方程求解

**所属 Session：** [Efficient Transformers](index.md) · [SC 2024](../index.md)

**作者：** Xun Wang, Zeyang Zhu, Xiangyu Meng, Tao Song

**来源：** SC 2024，pp. 1227–1240；[DOI](https://doi.org/10.1109/SC41406.2024.00084)

## 英文摘要

Fourier Neural Operator (FNO) has been proven to be a universal and effective deep learning framework capable of achieving remarkable accuracy on Partial Differential Equation (PDE) solution problem. However, certain key components of emerging FNO-based models cannot leverage hardware potential, which makes it difficult to apply in high resolution and high real-time demand scenario. This paper presents a high optimized model called Speed Galerkin Transformer, including multilevel parallel SliceK-SplitK-ReduceK strategy for batched skinny matrix multiplication, memory layout optimization for QKV matrices and positional encodings and multi-head layer normalization fusion, as well as batched transposition optimization with strided scattering and gathering in 2D FNO, and these strategies can achieve 10.29x, 4.41x and 2.38x speedup respectively under specific configuration. When solving the Darcy Flow equation at 512x512 resolution, the Speed Galerkin Transformer model can achieve about 1.72x speedup, and achieve more than 90% parallel efficiency on 8 GPUs.

## 中文摘要

傅里叶神经算子（FNO）已被证明是一个通用且有效的深度学习框架，能够在偏微分方程（PDE）求解问题上取得显著精度。然而，新兴的基于 FNO 的模型的某些关键组件无法发挥硬件潜力，这使得其难以应用于高分辨率和高实时性要求的场景。本文提出一个经过高度优化的模型，称为 Speed Galerkin Transformer，包括针对批量瘦长矩阵乘法的多级并行 SliceK-SplitK-ReduceK 策略、QKV 矩阵与位置编码的内存布局优化以及多头层归一化融合，还有 2D FNO 中带有跨步散射与收集的批量转置优化；这些策略在特定配置下分别可实现 10.29x、4.41x 和 2.38x 的加速。在求解 512x512 分辨率的 Darcy Flow 方程时，Speed Galerkin Transformer 模型可获得约 1.72x 的加速，并在 8 块 GPU 上达到超过 90% 的并行效率。

## 英文关键词

Galerkin Attention, Fourier Neural Operator, Darcy Flow Equation, Model Acceleration Using GPUs

## 中文关键词

Galerkin 注意力；傅里叶神经算子；Darcy Flow 方程；基于 GPU 的模型加速

[返回 Efficient Transformers](index.md) · [SC 2024 主页](../index.md)
