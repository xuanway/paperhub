---
title: "MicroVSA: An Ultra-Lightweight Vector Symbolic Architecture-based Classifier Library for Always-On Inference on Tiny Microcontrollers"
description: "ASPLOS 2024 · Session 8D · MicroVSA：面向微型微控制器常开推理的超轻量向量符号架构分类器库"
tags:
  - "ASPLOS2024"
  - "Vector Symbolic Architecture"
  - "Microcontroller"
  - "Machine Learning"
---

# MicroVSA: An Ultra-Lightweight Vector Symbolic Architecture-based Classifier Library for Always-On Inference on Tiny Microcontrollers

**中文标题：** MicroVSA：面向微型微控制器常开推理的超轻量向量符号架构分类器库

**所属 Session：** [Session 8D](index.md) · [ASPLOS 2024](../index.md)

**作者：** Nuntipat Narkthong, Shijin Duan, Shaolei Ren, Xiaolin Xu

**来源：** ASPLOS 2024 第 2 卷，pp. 730–745；[DOI](https://doi.org/10.1145/3620665.3640374)

## 英文摘要

Artificial intelligence (AI) on tiny edge devices has become feasible thanks to the emergence of high-performance microcontrollers (MCUs) and lightweight machine learning (ML) models. Nevertheless, the cost and power consumption of these MCUs and the computation requirements of these ML algorithms still present barriers that prevent the widespread inclusion of AI functionality on smaller, cheaper, and lower-power devices. Thus, there is an urgent need for a more efficient ML algorithm and implementation strategy suitable for lower-end MCUs. This paper presents MicroVSA, a library of optimized implementations of a low-dimensional computing (LDC) classifier, a recently proposed variant of vector symbolic architecture (VSA), for 8, 16, and 32-bit MCUs. MicroVSA achieves up to 21.86x speedup and 8x less flash utilization compared to the vanilla LDC. Evaluation results on the three most common always-on inference tasks – myocardial infarction detection, human activity recognition, and hot word detection – demonstrate that MicroVSA outperforms traditional classifiers and achieves comparable accuracy to tiny deep learning models, while requiring only a few ten bytes of RAM and can easily fit in tiny 8-bit MCUs. For instance, our model for recognizing human activity from inertial sensor data only needs 2.46 KiB of flash and 0.02 KiB of RAM and can complete one inference in 0.85 ms on a 32-bit ARM Cortex-M4 MCU or 11.82 ms on a tiny 8-bit AVR MCU, whereas the RNN model running on a higher-end ARM Cortex-M3 requires 62.0 ms. Our study suggests that ubiquitous ML deployment on low-cost tiny MCUs is possible, and more study on VSA model training, model compression, and implementation techniques is needed to further lower the cost and power of ML on edge devices.

## 中文摘要

得益于高性能微控制器（MCU）和轻量级机器学习（ML）模型的出现，微型边缘设备上的人工智能（AI）已成为可能。然而，这些 MCU 的成本和功耗以及这些 ML 算法的计算需求仍然构成障碍，阻碍了 AI 功能在更小、更便宜、功耗更低的设备上的广泛部署。因此，迫切需要一种更适合低端 MCU 的更高效的 ML 算法及实现策略。本文提出 MicroVSA，一个针对 8 位、16 位和 32 位 MCU 的低维计算（LDC）分类器优化实现库，LDC 是最近提出的一种向量符号架构（VSA）变体。与原始 LDC 相比，MicroVSA 实现了最高 21.86 倍的加速和 8 倍的 flash 占用降低。在三种最常见的常开推理任务——心肌梗死检测、人体活动识别和热词检测——上的评估结果表明，MicroVSA 优于传统分类器，并达到与微小深度学习模型相当的精度，同时仅需几十字节的 RAM，可以轻松适配微型 8 位 MCU。例如，我们从惯性传感器数据识别人体活动的模型仅需 2.46 KiB 的 flash 和 0.02 KiB 的 RAM，并可在 32 位 ARM Cortex-M4 MCU 上于 0.85 ms 内完成一次推理，或在微型 8 位 AVR MCU 上于 11.82 ms 内完成；而在更高端的 ARM Cortex-M3 上运行的 RNN 模型需要 62.0 ms。我们的研究表明，在低成本微型 MCU 上实现普适的 ML 部署是可能的，并且需要进一步研究 VSA 模型训练、模型压缩和实现技术，以进一步降低边缘设备上 ML 的成本和功耗。

## 英文关键词

Vector Symbolic Architecture ; Microcontroller ; Machine Learning

## 中文关键词

向量符号架构；微控制器；机器学习

[返回 Session 8D](index.md) · [ASPLOS 2024 主页](../index.md)