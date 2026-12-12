---
title: "Addition is Most You Need: Efficient Floating-Point SRAM Compute-in-Memory by Harnessing Mantissa Addition"
description: "DAC 2024 · Memories Have a Mind of Their Own · 加法才是你最需要的：利用尾数加法的能效浮点 SRAM 存内计算"
tags:
  - "DAC2024"
  - "Floating-Point DNN"
  - "SRAM Compute-in-Memory"
  - "Mantissa Sub-Addition"
---

# Addition is Most You Need: Efficient Floating-Point SRAM Compute-in-Memory by Harnessing Mantissa Addition

**中文标题：** 加法才是你最需要的：利用尾数加法的能效浮点 SRAM 存内计算

**所属 Session：** [Memories Have a Mind of Their Own](index.md) · [DAC 2024](../index.md)

**作者：** Weidong Cao, Jian Gao, Xin Xin, Xuan Zhang

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a156；[DOI](https://doi.org/10.1145/3649329.3655930)

## 英文摘要

The compute-in-memory (CIM) paradigm holds great promise to efficiently accelerate machine learning workloads. Among memory devices, static random-access memory (SRAM) stands out as a practical choice for its exceptional reliability in the digital domain and excellent scalability. Recently, there has been a growing interest in accelerating /f_loating-point (FP) deep neural networks (DNNs) with SRAM CIM due to their critical importance in DNN training and high-accurate inference. This paper proposes an energy-efficient SRAM CIM macro for FP DNNs. To achieve the design, we identify a lightweight approach that decomposes conventional FP mantissa multiplication into two parts: mantissa sub-addition (sub-ADD) and mantissa sub-multiplication (sub-MUL). Our study shows that while mantissa sub-MUL is compute-intensive, it only contributes to the minority of FP products, whereas mantissa sub-ADD, although compute-light, accounts for the majority of FP products. Recognizing "Addition is Most You Need", we develop a novel hybriddomain SRAM CIM macro to accurately handle mantissa sub-ADD in the digital domain while improving the energy efficiency of mantissa sub-MUL using analog computing. Experiments with the MLPerf benchmark show its remarkable improvement in energy efficiency on average by 3×∼ 3.6× (2.5×∼3.1×) in inference (training) compared to a fully digital baseline without any accuracy loss, showcasing its great potential for FP DNN acceleration.

## 中文摘要

存内计算（CIM）范式在高效加速机器学习工作负载方面具有巨大潜力。在各种存储器件中，静态随机存取存储器（SRAM）因其在数字域中卓越的可靠性和出色的可扩展性而成为实用之选。近来，随着浮点（FP）深度神经网络（DNN）在 DNN 训练与高精度推理中的关键重要性日益凸显，使用 SRAM CIM 加速浮点 DNN 受到了越来越多的关注。本文提出一种面向 FP DNN 的高能效 SRAM CIM 宏单元。为实现该设计，我们找到了一种轻量级方法，将传统的 FP 尾数乘法分解为两部分：尾数子加法（sub-ADD）与尾数子乘法（sub-MUL）。我们的研究表明，尾数子乘法虽然计算密集，但仅贡献少数的 FP 乘积；而尾数子加法虽然计算轻量，却占据大多数 FP 乘积。认识到“加法才是你最需要的”，我们开发了一种新颖的混合域 SRAM CIM 宏单元，在数字域中精确处理尾数子加法，同时利用模拟计算提升尾数子乘法的能效。使用 MLPerf 基准测试的实验表明，与全数字基线相比，该设计在推理（训练）中平均能效提升 3×～3.6×（2.5×～3.1×），且无任何精度损失，展现出其在 FP DNN 加速方面的巨大潜力。

## 英文关键词

Floating-Point DNN ; SRAM Compute-in-Memory ; Mantissa Sub-Addition ; Hybrid-Domain CIM Macro ; Energy Efficiency

## 中文关键词

浮点 DNN；SRAM 存内计算；尾数子加法；混合域 CIM 宏单元；能效

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
