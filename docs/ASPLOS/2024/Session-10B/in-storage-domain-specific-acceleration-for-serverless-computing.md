---
title: "In-Storage Domain-Specific Acceleration for Serverless Computing"
description: "ASPLOS 2024 · Session 10B · 面向无服务器计算的存储内领域专用加速"
tags:
  - "ASPLOS2024"
  - "Serverless Function"
  - "Serverless Computing"
  - "Disaggregated Datacenter"
---

# In-Storage Domain-Specific Acceleration for Serverless Computing

**中文标题：** 面向无服务器计算的存储内领域专用加速

**所属 Session：** [Session 10B](index.md) · [ASPLOS 2024](../index.md)

**作者：** Rohan Mahapatra, Soroush Ghodrati, Byung Hoon Ahn, Sean Kinzer, Shu-Ting Wang, Hanyang Xu, Lavanya Karthikeyan, Hardik Sharma, Amir Yazdanbakhsh, Mohammad Alian, Hadi Esmaeilzadeh

**来源：** ASPLOS 2024 第 2 卷，pp. 530–548；[DOI](https://doi.org/10.1145/3620665.3640413)

## 英文摘要

While (I) serverless computing is emerging as a popular form of cloud execution, datacenters are going through major changes: (II) storage dissaggregation in the system infrastructure level and (III) integration of domain-specific accelerators in the hardware level. Each of these three trends individually provide significant benefits; however, when combined the benefits diminish. On the convergence of these trends, the paper makes the observation that for serverless functions, the overhead of accessing dissaggregated storage overshadows the gains from accelerators. Therefore, to benefit from all these trends in conjunction, we propose In-Storage Domain-Specific Acceleration for Serverless Computing (dubbed DSCS-Serverless1). The idea contributes a server-less model that utilizes a programmable accelerator embedded within computational storage to unlock the potential of acceleration in disaggregated datacenters. Our results with eight applications show that integrating a comparatively small accelerator within the storage (DSCS-Serverless) that fits within the storage’s power constraints (25 Watts), significantly outperforms a traditional disaggregated system that utilizes NVIDIA RTX 2080 Ti GPU (250 Watts). Further, the work highlights that disaggregation, serverless model, and the limited power budget for computation in storage device require a different design than the conventional practices of integrating microprocessors and FPGAs. This insight is in contrast with current practices of designing computational storage devices that are yet to address the challenges associated with the shifts in datacenters. In comparison with two such conventional designs that use ARM cores or a Xilinx FPGA, DSCS-Serverless provides 3.7× and 1.7× end-to-end application speedup, 4.3× and 1.9× energy reduction, and 3.2× and 2.3× better cost efficiency, respectively.

## 中文摘要

一方面（I），无服务器计算正在成为流行的云执行形式；与此同时，数据中心正经历重大变化：（II）系统基础设施层面的存储解耦（disaggregation），以及（III）硬件层面领域专用加速器的集成。这三种趋势各自单独都能带来显著收益；然而一旦结合，收益便会减弱。在这些趋势的交汇处，本文观察到：对于无服务器函数，访问解耦存储的开销掩盖了加速器带来的收益。因此，为了同时受益于上述所有趋势，我们提出面向无服务器计算的存储内领域专用加速（In-Storage Domain-Specific Acceleration for Serverless Computing，简称 DSCS-Serverless）。该思路贡献了一个无服务器模型，它利用嵌入在计算存储内部的可编程加速器，释放解耦式数据中心中加速的潜力。我们在八个应用上的结果表明，在存储内部集成一个相对较小的加速器（DSCS-Serverless），并且其功耗能落在存储的功耗约束（25 瓦）之内，就能显著优于使用 NVIDIA RTX 2080 Ti GPU（250 瓦）的传统解耦系统。进一步地，该工作强调：解耦、无服务器模型以及存储设备内计算有限的功耗预算，要求采用不同于传统集成微处理器与 FPGA 做法的设计方案。这一洞见与当前计算存储设备的设计实践形成对比，后者尚未应对数据中心转变所带来的挑战。与两种使用 ARM 核或 Xilinx FPGA 的传统设计相比，DSCS-Serverless 分别带来 3.7× 和 1.7× 的端到端应用加速、4.3× 和 1.9× 的能耗降低，以及 3.2× 和 2.3× 更优的成本效率。

## 英文关键词

Serverless Function ; Serverless Computing ; Disaggregated Datacenter ; Domain Specific Architecture (DSA) ; Computational Storage Drive (CSD) ; Storage Systems ; Accelerator ; In-Storage Acceleration ; Neural Processing Unit (NPU) ; Large Language Model (LLM) ; Deep Neural Network (DNN)

## 中文关键词

无服务器函数；无服务器计算；解耦式数据中心；领域专用架构（DSA）；计算存储盘（CSD）；存储系统；加速器；存储内加速；神经网络处理单元（NPU）；大语言模型（LLM）；深度神经网络（DNN）

[返回 Session 10B](index.md) · [ASPLOS 2024 主页](../index.md)