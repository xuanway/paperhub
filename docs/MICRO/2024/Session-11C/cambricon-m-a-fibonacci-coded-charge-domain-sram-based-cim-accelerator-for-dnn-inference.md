---
title: "Cambricon-M: A Fibonacci-Coded Charge-Domain SRAM-Based CIM Accelerator for DNN Inference"
description: "MICRO 2024 · Session 11C · Cambricon-M：面向 DNN 推理的斐波那契编码电荷域 SRAM 存内计算加速器"
tags:
  - "MICRO2024"
  - "Fibonacci-coding"
  - "Computing-in-memory"
  - "Accelerator"
---

# Cambricon-M: A Fibonacci-Coded Charge-Domain SRAM-Based CIM Accelerator for DNN Inference

**中文标题：** Cambricon-M：面向 DNN 推理的斐波那契编码电荷域 SRAM 存内计算加速器

**所属 Session：** [Session 11C](index.md) · [MICRO 2024](../index.md)

**作者：** Hongrui Guo, Mo Zou, Yifan Hao, Zidong Du, Erxiang Ren, Yang Liu, Yongwei Zhao, Tianrui Ma, Rui Zhang, Xing Hu, Fei Qiao, Zhiwei Xu, Qi Guo, Tianshi Chen

**来源：** MICRO 2024，pp. 1663–1677；[DOI](https://doi.org/10.1109/MICRO61859.2024.00121)

## 英文摘要

Charge-domain SRAM-based Computing-in-memory (CIM) proves to be a promising method for DNN inference, and benefits from avoiding data movement between computing units and memory. However, the high resolution Analog-to-Digital Converters (ADCs) dominates the energy consumption (up to 64%), limiting the energy efficiency of SRAM-CIM architectures. The main reason is the wide range of input analog values, requiring high resolution ADCs to convert the high precision averaged analog voltages into high bitwidth digital data. In this paper, to reduce the ADC overhead, we propose Cambricon-M, a novel Fibonacci-coded SRAM-based charge-domain CIM accelerator for DNN inference. Cambricon-M features the Fibonacci coding, which guarantees low density of '1' in operands (i.e., the adjacent two bits of each '1' are both '0'), narrowing the output voltage range and enabling low resolution ADCs. Further, Cambricon-M exploits the high bit-level sparsity to address the extra energy and area overhead caused by the larger bitwidth in Fibonacci coding. Specifically, Cambricon-M proposes zero-skipping methods to reduce ineffectual input/output, and the bit-slice based compression method to reduce memory capacity/bandwidth pressure. Experimental results show that Cambricon-M reduces ADC energy by 68.7%, and improves the energy efficiency 3.48× and 1.62× compared to TPUv4 and an ISAAC-based charge-domain SRAM-CIM accelerator.

## 中文摘要

基于电荷域 SRAM 的存内计算（CIM）被证明是 DNN 推理的一种有前景方法，其优势在于避免了计算单元与内存之间的数据移动。然而，高分辨率模数转换器（ADC）主导了能耗（最高达 64%），限制了 SRAM-CIM 架构的能效。主要原因在于输入模拟值范围很宽，需要高分辨率 ADC 才能把高精度的平均模拟电压转换为高比特宽的数字数据。本文为降低 ADC 开销，提出 Cambricon-M——一种面向 DNN 推理的新颖斐波那契编码电荷域 SRAM 存内计算加速器。Cambricon-M 采用斐波那契编码，可保证操作数中“1”的密度很低（即每个“1”的相邻两位均为“0”），从而收窄输出电压范围并支持低分辨率 ADC。进一步地，Cambricon-M 利用高比特级稀疏性来应对斐波那契编码较大比特宽带来的额外能耗与面积开销。具体而言，Cambricon-M 提出零跳过（zero-skipping）方法以减少无效的输入/输出，并提出基于位切片（bit-slice）的压缩方法以降低内存容量/带宽压力。实验结果表明，Cambricon-M 将 ADC 能耗降低 68.7%，并相比 TPUv4 与一款基于 ISAAC 的电荷域 SRAM-CIM 加速器分别将能效提升 3.48× 与 1.62×。

## 英文关键词

Fibonacci-coding; Computing-in-memory; Accelerator

## 中文关键词

斐波那契编码；存内计算；加速器

[返回 Session 11C](index.md) · [MICRO 2024 主页](../index.md)
