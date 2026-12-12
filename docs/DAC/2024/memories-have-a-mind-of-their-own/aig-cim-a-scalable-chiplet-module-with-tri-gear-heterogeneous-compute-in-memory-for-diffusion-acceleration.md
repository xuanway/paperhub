---
title: "AIG-CIM: A Scalable Chiplet Module with Tri-Gear Heterogeneous Compute-in-Memory for Diffusion Acceleration"
description: "DAC 2024 · Memories Have a Mind of Their Own · AIG-CIM：面向扩散模型加速的三档异构存内计算可扩展芯粒模块"
tags:
  - "DAC2024"
  - "Diffusion Model"
  - "Compute-in-Memory (CIM)"
  - "Heterogeneous CIM"
---

# AIG-CIM: A Scalable Chiplet Module with Tri-Gear Heterogeneous Compute-in-Memory for Diffusion Acceleration

**中文标题：** AIG-CIM：面向扩散模型加速的三档异构存内计算可扩展芯粒模块

**所属 Session：** [Memories Have a Mind of Their Own](index.md) · [DAC 2024](../index.md)

**作者：** Yiqi Jing, Meng Wu, Jiaqi Zhou, Yiyang Sun, Yufei Ma, Ru Huang, Tianyu Jia, Le Ye

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a145；[DOI](https://doi.org/10.1145/3649329.3657373)

## 英文摘要

The emergence of Diffusion models has gained significant attention in the field of Artificial Intelligence Generated Content. While Diffusion demonstrates impressive image generation capability, it faces hardware deployment challenges due to its unique model architecture and computation requirement. In this paper, we present a hardware accelerator design, i.e. AIG-CIM, which incorporates tri-gear heterogeneous digital compute-in-memory to address the flexible data reuse demands in Diffusion models. Our framework offers a collaborative design methodology for large generative models from the computational circuit-level to the multi-chip-module system-level. We implemented and evaluated the AIG-CIM accelerator using TSMC 22nm technology. For several Diffusion inferences, scalable AIG-CIM chiplets achieve 21.3× latency reduction, up to 231.2× throughput improvement and three orders of magnitude energy efficiency improvement compared to RTX 3090 GPU.

## 中文摘要

扩散模型的出现已在人工智能生成内容领域引起广泛关注。尽管扩散模型展现出令人印象深刻的图像生成能力，但由于其独特的模型架构与计算需求，在硬件部署上仍面临挑战。本文提出一种硬件加速器设计，即 AIG-CIM，它采用三档异构数字存内计算，以应对扩散模型中灵活的数据复用需求。我们的框架为大型生成模型提供了一套从计算电路级到多芯片模块系统级的协同设计方法。我们采用 TSMC 22nm 工艺实现并评估了 AIG-CIM 加速器。对于若干扩散模型推理任务，与 RTX 3090 GPU 相比，可扩展的 AIG-CIM 芯粒实现了 21.3× 的延迟降低、高达 231.2× 的吞吐率提升以及三个数量级的能效提升。

## 英文关键词

Diffusion Model ; Compute-in-Memory (CIM) ; Heterogeneous CIM ; Chiplet Module ; Tri-gear Design

## 中文关键词

扩散模型；存内计算（CIM）；异构 CIM；芯粒模块；三档设计

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
