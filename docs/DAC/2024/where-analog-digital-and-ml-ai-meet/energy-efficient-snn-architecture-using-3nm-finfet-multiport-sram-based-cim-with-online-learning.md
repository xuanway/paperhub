---
title: "Energy-efficient SNN Architecture using 3nm FinFET Multiport SRAM-based CIM with Online Learning"
description: "DAC 2024 · Where Analog, Digital, and ML/AI Meet! · ESAM：采用 3nm FinFET 多端口 SRAM 存内计算并支持在线学习的高能效 SNN 架构"
tags:
  - "DAC2024"
  - "Compute-In-Memory (CIM)"
  - "multiport SRAM"
  - "Spiking Neural Network (SNN)"
---

# Energy-efficient SNN Architecture using 3nm FinFET Multiport SRAM-based CIM with Online Learning

**中文标题：** ESAM：采用 3nm FinFET 多端口 SRAM 存内计算并支持在线学习的高能效 SNN 架构

**所属 Session：** [Where Analog, Digital, and ML/AI Meet!](index.md) · [DAC 2024](../index.md)

**作者：** Lucas Huijbregts, Hsiao-Hsuan Liu, Paul Detterer, Said Hamdioui, Amirreza Yousefzadeh, Rajendra Bishnoi

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a260；[DOI](https://doi.org/10.1145/3649329.3656514)

## 英文摘要

Current Artificial Intelligence (AI) computation systems face challenges, primarily from the memory-wall issue, limiting overall system-level performance, especially for Edge devices with constrained battery budgets, such as smartphones, wearables, and Internet-of-Things sensor systems. In this paper, we propose a new SRAM-based Compute-In-Memory (CIM) accelerator optimized for Spiking Neural Networks (SNNs) Inference. Our proposed architecture employs a multiport SRAM design with multiple decoupled Read ports to enhance the throughput and Transposable ReadWrite ports to facilitate online learning. Furthermore, we develop an Arbiter circuit for efficient data-processing and port allocations during the computation. Results for a 128×128 array in 3nm FinFET technology demonstrate a 3.1× improvement in speed and a 2.2× enhancement in energy efficiency with our proposed multiport SRAM design compared to the traditional single-port design. At system-level, a throughput of 44 MInf/s at 607 pJ/Inf and 29mW is achieved. ACKNOWLEDGMENTS This work is partially funded by the European Union, DAIS (Grant No. 101007273), CONVOLVE (Grant No. 101070374) and NEUROKIT2E (Grant No. 101112268).

## 中文摘要

当前的人工智能（AI）计算系统面临诸多挑战，主要来自内存墙（memory-wall）问题，这限制了系统整体性能，对于电池预算受限的边缘设备（如智能手机、可穿戴设备以及物联网传感器系统）尤为如此。本文提出了一种面向脉冲神经网络（Spiking Neural Network，SNN）推理优化的新型基于 SRAM 的存内计算（Compute-In-Memory，CIM）加速器。我们提出的架构采用多端口 SRAM 设计，具备多个解耦的读端口以提升吞吐率，并采用可转置的读写端口以支持在线学习。此外，我们设计了一个仲裁器（Arbiter）电路，用于在计算过程中实现高效的数据处理与端口分配。在 3nm FinFET 工艺下，128×128 阵列的结果表明：与传统单端口设计相比，我们提出的多端口 SRAM 设计在速度上提升 3.1×，在能效上提升 2.2×。在系统层面，实现了 44 MInf/s 的吞吐率，能效为 607 pJ/Inf，功耗为 29 mW。致谢：本工作得到欧盟部分资助，项目包括 DAIS（资助号 101007273）、CONVOLVE（资助号 101070374）与 NEUROKIT2E（资助号 101112268）。

## 英文关键词

Compute-In-Memory (CIM) ; multiport SRAM ; Spiking Neural Network (SNN) ; online learning ; 3nm FinFET

## 中文关键词

存内计算（CIM）；多端口 SRAM；脉冲神经网络（SNN）；在线学习；3nm FinFET

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
