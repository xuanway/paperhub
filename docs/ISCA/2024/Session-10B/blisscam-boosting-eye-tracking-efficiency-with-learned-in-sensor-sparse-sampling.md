---
title: "BlissCam: Boosting Eye Tracking Efficiency with Learned In-Sensor Sparse Sampling"
description: "ISCA 2024 · Session 10B · BlissCam：借助学习型传感器内稀疏采样提升眼动追踪效率"
tags:
  - "ISCA2024"
  - "In-Sensor Computing"
  - "Eye Tracking"
  - "Sparse Sensing"
---

# BlissCam: Boosting Eye Tracking Efficiency with Learned In-Sensor Sparse Sampling

**中文标题：** BlissCam：借助学习型传感器内稀疏采样提升眼动追踪效率

**所属 Session：** [Session 10B](index.md) · [ISCA 2024](../index.md)

**作者：** Yu Feng, Tianrui Ma, Yuhao Zhu, Xuan Zhang

**来源：** ISCA 2024，pp. 1262–1277；[DOI](https://doi.org/10.1109/ISCA59077.2024.00094)

## 英文摘要

Eye tracking is becoming an increasingly important task domain in emerging computing platforms such as Augmented/Virtual Reality (AR/VR). Today's eye tracking system suffers from long end-to-end tracking latency and can easily eat up half of the power budget of a mobile VR device. Most existing optimization efforts exclusively focus on the computation pipeline by optimizing the algorithm and/or designing dedicated accelerators while largely ignoring the front-end of any eye tracking pipeline: the image sensor. This paper makes a case for co-designing the imaging system with the computing system. In particular, we propose the notion of "in-sensor sparse sampling", whereby the pixels are drastically downsampled (by 20×) within the sensor. Such in-sensor sampling enhances the overall tracking efficiency by significantly reducing 1) the power consumption of the sensor readout chain and sensor-host communication interfaces, two major power contributors, and 2) the work done on the host, which receives and operates on far fewer pixels. With careful reuse of existing pixel circuitry, our proposed BLISSCAM requires little hardware augmentation to support the in-sensor operations. Our synthesis results show up to 8.2 × energy reduction and 1.4 × latency reduction over existing eye tracking pipelines.

## 中文摘要

在增强/虚拟现实（AR/VR）等新兴计算平台中，眼动追踪正成为日益重要的任务领域。当今的眼动追踪系统存在端到端追踪延迟过长的问题，且很容易占去移动 VR 设备一半的功耗预算。现有大多数优化工作仅专注于计算流水线，通过优化算法和/或设计专用加速器来改进，却在很大程度上忽略了任何眼动追踪流水线的前端：图像传感器。本文主张将成像系统与计算系统协同设计。具体而言，我们提出「传感器内稀疏采样」的概念，即在传感器内部对像素进行大幅降采样（20×）。这种传感器内采样通过显著降低以下两方面来提升整体追踪效率：1）传感器读出链路与传感器-主机通信接口这两大主要功耗来源的功耗；2）主机侧的工作量——主机接收并处理的像素数大为减少。通过谨慎复用现有的像素电路，我们提出的 BLISSCAM 只需很少的硬件增强即可支持传感器内操作。我们的综合结果表明，相比现有眼动追踪流水线，其能耗最多降低 8.2×，延迟最多降低 1.4×。

## 英文关键词

In-Sensor Computing; Eye Tracking; Sparse Sensing; AR/VR

## 中文关键词

传感器内计算；眼动追踪；稀疏感知；AR/VR

[返回 Session 10B](index.md) · [ISCA 2024 主页](../index.md)
