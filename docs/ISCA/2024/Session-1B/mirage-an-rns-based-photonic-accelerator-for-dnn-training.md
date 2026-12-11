---
title: "Mirage: An RNS-Based Photonic Accelerator for DNN Training"
description: "ISCA 2024 · Session 1B · Mirage：一种基于 RNS 的 DNN 训练光计算加速器"
tags:
  - "ISCA2024"
  - "emerging technologies"
  - "silicon photonics"
  - "DNN training"
---

# Mirage: An RNS-Based Photonic Accelerator for DNN Training

**中文标题：** Mirage：一种基于 RNS 的 DNN 训练光计算加速器

**所属 Session：** [Session 1B](index.md) · [ISCA 2024](../index.md)

**作者：** Cansu Demirkiran, Guowei Yang, Darius Bunandar, Ajay Joshi

**来源：** ISCA 2024，pp. 73–87；[DOI](https://doi.org/10.1109/ISCA59077.2024.00016)

## 英文摘要

Photonic computing is a compelling avenue for performing highly efficient matrix multiplication, a crucial operation in Deep Neural Networks (DNNs). While this method has shown great success in DNN inference, meeting the high precision demands of DNN training proves challenging due to the precision limitations imposed by costly data converters and the analog noise inherent in photonic hardware. This paper proposes Mirage, a photonic DNN training accelerator that overcomes the precision challenges in photonic hardware using the Residue Number System (RNS). RNS is a numeral system based on modular arithmetic—allowing us to perform high-precision operations via multiple low-precision modular operations. In this work, we present a novel micro-architecture and dataflow for an RNS-based photonic tensor core performing modular arithmetic in the analog domain. By combining RNS and photonics, Mirage provides high energy efficiency without compromising precision and can successfully train state-of-the-art DNNs achieving accuracy comparable to FP32 training. Our study shows that on average across several DNNs when compared to systolic arrays, Mirage achieves more than 23.8× faster training and 32.1× lower EDP in an iso-energy scenario and consumes 42.8× lower power with comparable or better EDP in an iso-area scenario.

## 中文摘要

光子计算是执行高效矩阵乘法（matrix multiplication）的一条极具吸引力的途径，而矩阵乘法是深度神经网络（Deep Neural Network，DNN）中的一项关键运算。尽管该方法在 DNN 推理（inference）中已展现出巨大成功，但要满足 DNN 训练（training）的高精度需求却被证明颇具挑战，原因在于昂贵的数据转换器（data converter）所带来的精度限制，以及光子硬件固有的模拟噪声（analog noise）。本文提出 Mirage，一种光子 DNN 训练加速器，它利用剩余数系统（Residue Number System，RNS）来克服光子硬件中的精度挑战。RNS 是一种基于模运算（modular arithmetic）的数制，使我们能够通过多次低精度模运算来完成高精度运算。在本工作中，我们提出了一种新颖的微架构与数据流，用于实现一个在模拟域（analog domain）执行模运算的、基于 RNS 的光子张量核心（photonic tensor core）。通过将 RNS 与光子学相结合，Mirage 在不牺牲精度的前提下提供了高能效，并能够成功训练最先进的 DNN，达到与 FP32 训练相当的准确率。我们的研究表明，在若干 DNN 上平均而言，与脉动阵列（systolic array）相比，Mirage 在等能量（iso-energy）场景下实现了超过 23.8× 的更快的训练速度与 32.1× 更低的 EDP，并在等面积（iso-area）场景下以相当或更优的 EDP 获得了 42.8× 更低的功耗。

## 英文关键词

emerging technologies; silicon photonics; DNN training; analog computing

## 中文关键词

新兴技术；硅光子学；DNN 训练；模拟计算

[返回 Session 1B](index.md) · [ISCA 2024 主页](../index.md)
