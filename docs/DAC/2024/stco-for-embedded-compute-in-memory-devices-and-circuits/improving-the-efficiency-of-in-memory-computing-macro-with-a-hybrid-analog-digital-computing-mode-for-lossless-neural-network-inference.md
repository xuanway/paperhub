---
title: "Improving the Efficiency of In-Memory-Computing Macro with a Hybrid Analog-Digital Computing Mode for Lossless Neural Network Inference"
description: "DAC 2024 · STCO for Embedded Compute in Memory Devices and Circuits · 以混合模数计算模式提升存内计算宏单元效率以实现无损神经网络推理"
tags:
  - "DAC2024"
  - "Processing-in-Memory"
  - "SRAM"
  - "Machine Learning Acceleration"
---

# Improving the Efficiency of In-Memory-Computing Macro with a Hybrid Analog-Digital Computing Mode for Lossless Neural Network Inference

**中文标题：** 以混合模数计算模式提升存内计算宏单元效率以实现无损神经网络推理

**所属 Session：** [STCO for Embedded Compute in Memory Devices and Circuits](index.md) · [DAC 2024](../index.md)

**作者：** Qilin Zheng, Ziru Li, Jonathan Ku, Yitu Wang, Brady Taylor, Deliang Fan, Yiran Chen

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a313；[DOI](https://doi.org/10.1145/3649329.3658472)

## 英文摘要

Analog in-memory-computing (IMC) is an attractive technique with a higher energy efficiency to process machine learning workloads. However, the analog computing scheme suffers from large interface circuit overhead. In this work, we propose a macro with a hybrid analog-digital mode computation to reduce the precision requirement of the interface circuit. Considering the distribution of the multiplication and accumulation (MAC) value, we propose a nonlinear transfer function of the computing circuits by only accurately computing low MAC value in the analog domain with a digital mode to deal with the high MAC value with smaller possibility. Silicon measurement results show that the proposed macro could achieve 160 𝐺𝑂𝑃𝑆/𝑚𝑚2 area efficiency and 25.5 TOPS/W for 8b/8b matrix computation. The architectural-level evaluation for real workloads shows that the proposed macro can achieve up to 2.92× higher energy efficiency than conventional analog IMC designs.

## 中文摘要

模拟存内计算（analog in-memory-computing，IMC）是一种处理机器学习工作负载时具有更高能效的颇具吸引力的技术。然而，模拟计算方案受制于较大的接口电路开销。在本工作中，我们提出了一款采用模数混合模式计算的宏单元，以降低接口电路的精度要求。考虑乘累加（multiplication and accumulation，MAC）值的分布，我们提出了一种计算电路的非线性传递函数：在模拟域中仅精确计算低 MAC 值，而以数字模式处理出现可能性较小的高 MAC 值。硅片测试结果表明，所提出的宏单元在 8 位/8 位矩阵计算中可实现 160 𝐺𝑂𝑃𝑆/𝑚𝑚2 的面积效率和 25.5 TOPS/W 的能效。针对真实工作负载的架构级评估表明，与传统的模拟 IMC 设计相比，所提出的宏单元可实现最高 2.92 倍的能效提升。

## 英文关键词

Processing-in-Memory ; SRAM ; Machine Learning Acceleration ; hybrid analog-digital computing ; lossless inference

## 中文关键词

存内处理；SRAM；机器学习加速；模数混合计算；无损推理

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
