---
title: "GSCore: Efficient Radiance Field Rendering via Architectural Support for 3D Gaussian Splatting"
description: "ASPLOS 2024 · Session 4A · GSCore：通过 3D 高斯泼溅的架构支持实现高效辐射场渲染"
tags:
  - "ASPLOS2024"
  - "Accelerators"
  - "Gaussian Splatting"
  - "Rendering"
---

# GSCore: Efficient Radiance Field Rendering via Architectural Support for 3D Gaussian Splatting

**中文标题：** GSCore：通过 3D 高斯泼溅的架构支持实现高效辐射场渲染

**所属 Session：** [Session 4A](index.md) · [ASPLOS 2024](../index.md)

**作者：** Junseo Lee, Seokwon Lee, Jungi Lee, Junyong Park, Jaewoong Sim

**来源：** ASPLOS 2024 第 3 卷，pp. 497–511；[DOI](https://doi.org/10.1145/3620666.3651385)

## 英文摘要

This paper presents GSCore, a hardware acceleration unit that efficiently executes the rendering pipeline of 3D Gaussian Splatting with algorithmic optimizations. GSCore builds on the observations from an in-depth analysis of Gaussian-based radiance field rendering to enhance computational efficiency and bring the technique to wide adoption. In doing so, we present several optimization techniques, Gaussian shape-aware intersection test, hierarchical sorting, and subtile skipping, all of which are synergistically integrated with GSCore. We implement the hardware design of GSCore, synthesize it using a commercial 28nm technology, and evaluate the performance across a range of synthetic and real-world scenes with varying image resolutions. Our evaluation results show that GSCore achieves a 15.86× speedup on average over the mobile consumer GPU with a substantially smaller area and lower energy consumption.

## 中文摘要

本文提出 GSCore，一个高效执行 3D 高斯泼溅渲染流水线的硬件加速单元，并带有算法优化。GSCore 建立在对基于高斯的辐射场渲染的深入分析所得观察之上，以提升计算效率并推动该技术被广泛采用。为此，我们提出了若干优化技术：高斯形状感知的相交测试、层次化排序与子块跳过（subtile skipping），它们都与 GSCore 协同集成。我们实现了 GSCore 的硬件设计，使用商用 28nm 工艺对其进行综合，并在各种图像分辨率的合成与现实场景中评估性能。评估结果表明，GSCore 相比移动消费级 GPU 平均取得 15.86× 加速，同时面积显著更小、能耗更低。

## 英文关键词

Accelerators ; Gaussian Splatting ; Rendering

## 中文关键词

加速器；高斯泼溅；渲染

[返回 Session 4A](index.md) · [ASPLOS 2024 主页](../index.md)