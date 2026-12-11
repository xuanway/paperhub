---
title: "Cicero: Addressing Algorithmic and Architectural Bottlenecks in Neural Rendering by Radiance Warping and Memory Optimizations"
description: "ISCA 2024 · Session 10B · Cicero：通过辐射扭曲与内存优化解决神经渲染的算法与架构瓶颈"
tags:
  - "ISCA2024"
  - "Mobile Architecture"
  - "NeRF Acceleration"
  - "VR"
---

# Cicero: Addressing Algorithmic and Architectural Bottlenecks in Neural Rendering by Radiance Warping and Memory Optimizations

**中文标题：** Cicero：通过辐射扭曲与内存优化解决神经渲染的算法与架构瓶颈

**所属 Session：** [Session 10B](index.md) · [ISCA 2024](../index.md)

**作者：** Yu Feng, Zihan Liu, Jingwen Leng, Minyi Guo, Yuhao Zhu

**来源：** ISCA 2024，pp. 1293–1308；[DOI](https://doi.org/10.1109/ISCA59077.2024.00096)

## 英文摘要

Neural Radiance Field (NeRF) is widely seen as an alternative to traditional physically-based rendering. However, NeRF has not yet seen its adoption in resource-limited mobile systems such as Virtual and Augmented Reality (VR/AR), because it is simply extremely slow. On a mobile Volta GPU, even the state-of-the-art NeRF models generally execute only at 0.8 FPS. We show that the main performance bottlenecks are both algorithmic and architectural. We introduce, CICERO, to tame both forms of inefficiencies. We first introduce two algorithms, one fundamentally reduces the amount of work any NeRF model has to execute, and the other eliminates irregular DRAM accesses. We then describe an on-chip data layout strategy that eliminates SRAM bank conflicts. A pure software implementation of CICERO offers an 8.0× speed-up and 7.9× energy saving over a mobile Volta GPU. When compared to a baseline with a dedicated DNN accelerator, our speed-up and energy reduction increase to 28.2× and 37.8×, respectively — all with minimal quality loss (less than 1.0 dB peak signal-to-noise ratio reduction).

## 中文摘要

神经辐射场（NeRF）被广泛视为传统基于物理的渲染的替代方案。然而，NeRF 尚未在虚拟与增强现实（VR/AR）等资源受限的移动系统中获得采用，原因就在于它实在太慢。在移动 Volta GPU 上，即便最先进的 NeRF 模型通常也只能以 0.8 FPS 执行。我们指出，主要性能瓶颈既有算法层面的，也有架构层面的。我们提出 CICERO，以同时驯服这两类低效。我们首先引入两种算法：一种从根本上减少任何 NeRF 模型必须执行的工作量，另一种消除不规则的 DRAM 访问。随后，我们描述了一种片上数据布局策略，用以消除 SRAM Bank 冲突。CICERO 的纯软件实现相比移动 Volta GPU 带来 8.0× 的加速与 7.9× 的能耗节省。当与配备专用 DNN 加速器的基线相比时，我们的加速比与能耗降低分别提升至 28.2× 与 37.8×——而这一切都只带来极小的质量损失（峰值信噪比下降小于 1.0 dB）。

## 英文关键词

Mobile Architecture; NeRF Acceleration; VR

## 中文关键词

移动架构；NeRF 加速；VR

[返回 Session 10B](index.md) · [ISCA 2024 主页](../index.md)
