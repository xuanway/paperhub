---
title: "SRender: Boosting Neural Radiance Field Efficiency via Sensitivity-Aware Dynamic Precision Rendering"
description: "MICRO 2024 · Session 4B · SRender：通过敏感度感知动态精度渲染提升 NeRF 效率"
tags:
  - "MICRO2024"
  - "Neural Radiance Field"
  - "Mixed Precision"
  - "Accelerator"
---

# SRender: Boosting Neural Radiance Field Efficiency via Sensitivity-Aware Dynamic Precision Rendering

**中文标题：** SRender：通过敏感度感知动态精度渲染提升 NeRF 效率

**所属 Session：** [Session 4B](index.md) · [MICRO 2024](../index.md)

**作者：** Zhuoran Song, Houshu He, Fangxin Liu, Yifan Hao, Xinkai Song, Li Jiang, Xiaoyao Liang

**来源：** MICRO 2024，pp. 525–537；[DOI](https://doi.org/10.1109/MICRO61859.2024.00046)

## 英文摘要

Neural Radiance Field (NeRF) holds immense promise for generating photo-realistic images and videos. However, the computation and memory demands significantly impede its applicability in real-time tasks such as virtual reality and augmented reality. While accelerators dedicatedly designed for NeRF have emerged, they may not be the optimal solution as they only consider the optimization of full-precision NeRF models, leading to unsatisfactory memory and computation saving. This paper proposes Sensitivity-Aware Dynamic Precision Rendering, abbreviated as SRender, an algorithm-hardware co-design framework that borrows the idea of Adaptive Rendering commonly used in conventional graphics rendering to accelerate the rendering process of NeRF exploiting the fine-grained per-ray and per-point levels sensitivity. The fundamental idea behind SRender is that rays and points with high sensitivity require high-precision data types, while the insensitive rays and points do not, allowing them to be sacrificed for greater acceleration. Accordingly, the algorithm part of SRender dynamically configures the precision of the hash table and the multilayer perceptron (MLP), and the hardware part features a specialized accelerator that exploits this mixed-precision memory access and computation patterns. Specifically, we predict the sensitive rays and points based on low-precision hash encoding and feature computation. Then, we trigger a high-precision rendering again on the sensitive ones to guarantee the rendering quality. The hardware design of SRender includes a sensitivity prediction engine, coarse-then-fine-grained encoding engines, and a recovery engine, which translates the computational saving in the algorithm to real speedup. Using the coarse-then-fine-grained encoding engine, we maximize the data reuse on-chip, thereby reducing the stress of off-chip memory bandwidth. Experiments show that the edge-level SRender can achieve 3.94× and 34.06× speedup over state-of-the-art NeRF accelerator NeuRex and Jetson AGX Xavier GPU with negligible rendering quality loss.

## 中文摘要

神经辐射场（NeRF）在生成照片级真实感的图像与视频方面极具前景。然而，其计算与内存需求严重制约了它在虚拟现实、增强现实等实时任务中的适用性。尽管已出现专为 NeRF 设计的加速器，但它们只考虑对全精度 NeRF 模型的优化，因而内存与计算节省效果不佳，未必是最佳方案。本文提出敏感度感知动态精度渲染（Sensitivity-Aware Dynamic Precision Rendering，SRender）——一个算法—硬件协同设计框架，借鉴传统图形渲染中常用的自适应渲染思想，利用光线级与点级的细粒度敏感度来加速 NeRF 渲染过程。SRender 的核心思想是：高敏感度的光线与点需要高精度数据类型，而不敏感的光线与点则不需要，从而可以牺牲它们以换取更大加速。相应地，SRender 的算法部分动态配置哈希表与多层感知机（MLP）的精度，硬件部分则是一个专门的加速器，以利用这种混合精度的访存与计算模式。具体而言，我们基于低精度哈希编码与特征计算来预测敏感光线与点，随后对敏感者再次触发高精度渲染以保证渲染质量。SRender 的硬件设计包含敏感度预测引擎、粗到细粒度编码引擎与恢复引擎，从而把算法上的计算节省转化为实际加速。借助粗到细粒度编码引擎，我们最大化片上数据复用，减轻片外内存带宽压力。实验表明，边缘级 SRender 相比最先进的 NeRF 加速器 NeuRex 与 Jetson AGX Xavier GPU 分别取得 3.94× 与 34.06× 加速，且渲染质量损失可忽略。

## 英文关键词

Neural Radiance Field; dynamic precision; sensitivity-aware rendering; mixed precision; accelerator

## 中文关键词

神经辐射场；动态精度；敏感度感知渲染；混合精度；加速器

[返回 Session 4B](index.md) · [MICRO 2024 主页](../index.md)
