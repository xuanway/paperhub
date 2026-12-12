---
title: "Energy Efficient Convolutions with Temporal Arithmetic"
description: "ASPLOS 2024 · Session 5B · 使用时间算术实现高能效卷积"
tags:
  - "ASPLOS2024"
  - "convolution"
  - "temporal encoding"
  - "analog-to-time conversion"
---

# Energy Efficient Convolutions with Temporal Arithmetic

**中文标题：** 使用时间算术实现高能效卷积

**所属 Session：** [Session 5B](index.md) · [ASPLOS 2024](../index.md)

**作者：** Rhys Gretsch, Peiyang Song, Advait Madhavan, Jeremy Lau, Timothy Sherwood

**来源：** ASPLOS 2024 第 2 卷，pp. 354–368；[DOI](https://doi.org/10.1145/3620665.3640395)

## 英文摘要

Convolution is an important operation at the heart of many applications, including image processing, object detection, and neural networks. While data movement and coordination operations continue to be important areas for optimization in general-purpose architectures, for computation fused with sensor operation, the underlying multiply-accumulate (MAC) operations dominate power consumption. Non-traditional data encoding has been shown to reduce the energy consumption of this arithmetic, with options including everything from reduced-precision floating point to fully stochastic operation, but all of these approaches start with the assumption that a complete analog-to-digital conversion (ADC) has already been done for each pixel. While analog-to-time converters have been shown to use less energy, arithmetically manipulating temporally encoded signals beyond simple min, max, and delay operations has not previously been possible, meaning operations such as convolution have been out of reach. In this paper we show that arithmetic manipulation of temporally encoded signals is possible, practical to implement, and extremely energy efficient. The core of this new approach is a negative log transformation of the traditional numeric space into a ‘delay space’ where scaling (multiplication) becomes delay (addition in time). The challenge lies in dealing with addition and subtraction. We show these operations can also be done directly in this negative log delay space, that the associative and commutative properties still apply to the transformed operations, and that accurate approximations can be built efficiently in hardware using delay elements and basic CMOS logic elements. Furthermore, we show that these operations can be chained together in space or operated recurrently in time. This approach fits naturally into the staged ADC readout inherent to most modern cameras. To evaluate our approach, we develop a software system that automatically transforms traditional convolutions into delay space architectures. The resulting system is used to analyze and balance error from both a new temporal equivalent of quantization and delay element noise, resulting in designs that improve the energy per pixel of each convolution frame by more than 2× compared to a state-of-the-art while improving the energy delay product by four orders of magnitude.

## 中文摘要

卷积是许多应用（包括图像处理、目标检测和神经网络）核心的重要操作。虽然数据移动与协调操作在通用架构中仍是重要的优化领域，但对于与传感器操作融合的计算而言，底层的乘累加（MAC）操作主导了功耗消耗。非传统的数据编码已被证明能够降低这类算术的能耗，可选方案从降低精度的浮点到完全随机化运算不一而足，但这些方法都始于一个假设：每个像素的完整模数转换（ADC）已经完成。虽然模拟-时间转换器已被证明能耗更低，但对此类时间编码信号进行超出简单的最小、最大和延迟操作的算术处理此前一直不可能，这意味着诸如卷积之类的操作一直无法实现。本文表明，时间编码信号的算术处理是可行的、易于实现的，并且极其节能。这一新方法的核心是将传统数值空间做负对数变换，转换为“延迟空间”，在该空间中缩放（乘法）变为延迟（时间上的加法）。挑战在于处理加法与减法。我们表明这些操作也可以直接在该负对数延迟空间中完成，结合律与交换律对变换后的操作仍然适用，并且可以使用延迟元件和基本 CMOS 逻辑元件在硬件中高效地构建精确近似。此外，我们表明这些操作可以在空间上串联或在时间上循环执行。该方法自然地契合大多数现代相机固有的分阶段 ADC 读出过程。为评估我们的方法，我们开发了一个软件系统，可自动将传统卷积变换为延迟空间架构。所得系统用于分析和平衡来自一种新的时间版量化与延迟元件噪声这两者的误差，最终设计将每个卷积帧的每像素能耗相比最先进方案改善 2× 以上，同时将能量延迟积改善四个数量级。

## 英文关键词

convolution ; temporal encoding ; analog-to-time conversion ; delay space ; energy efficiency

## 中文关键词

卷积；时间编码；模拟-时间转换；延迟空间；能效

[返回 Session 5B](index.md) · [ASPLOS 2024 主页](../index.md)