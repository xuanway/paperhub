---
title: "Beyond Inference: Performance Analysis of DNN Server Overheads for Computer Vision"
description: "DAC 2024 · AI Efficiency From Far Memory to Cross-Platform Performance · 超越推理：面向计算机视觉的 DNN 服务器开销性能分析"
tags:
  - "DAC2024"
  - "DNN server overheads"
  - "computer vision pipeline"
  - "inference serving system"
---

# Beyond Inference: Performance Analysis of DNN Server Overheads for Computer Vision

**中文标题：** 超越推理：面向计算机视觉的 DNN 服务器开销性能分析

**所属 Session：** [AI Efficiency From Far Memory to Cross-Platform Performance](index.md) · [DAC 2024](../index.md)

**作者：** Ahmed Abou, Elhamayed, Susanne Balle, Deshanand Singh, Mohamed Abdelfattah

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a268；[DOI](https://doi.org/10.1145/3649329.3655960)

## 英文摘要

Deep neural network (DNN) inference has become an important part of many data-center workloads. This has prompted focused efforts to design ever-faster deep learning accelerators such as GPUs and TPUs. However, an end-to-end DNN-based vision application contains more than just DNN inference, including input decompression, resizing, sampling, normalization, and data transfer. In this paper, we perform a thorough evaluation of computer vision inference requests performed on a throughput-optimized serving system. We quantify the performance impact of server overheads such as data movement, preprocessing, and message brokers between two DNNs producing outputs at different rates. Our empirical analysis encompasses many computer vision tasks including image classification, segmentation, detection, depth-estimation, and more complex processing pipelines with multiple DNNs. Our results consistently demonstrate that end-to-end application performance can easily be dominated by data processing and data movement functions (up to 56% of end-to-end latency in a medium-sized image, and ∼ 80% impact on system throughput in a large image), even though these functions have been conventionally overlooked in deep learning system design. Our work identifies important performance bottlenecks in different application scenarios, achieves 2.25× better throughput compared to prior work, and paves the way for more holistic deep learning system design.

## 中文摘要

深度神经网络（DNN）推理已成为许多数据中心工作负载的重要组成部分。这推动了设计诸如 GPU 和 TPU 等更快深度学习加速器的集中努力。然而，一个基于 DNN 的端到端视觉应用所包含的远不止 DNN 推理，还包括输入解压缩、缩放、采样、归一化和数据传输。本文对在吞吐优化的服务系统上执行的计算机视觉推理请求进行了全面的评估。我们量化了服务器开销（如数据移动、预处理，以及以不同速率产生输出的两个 DNN 之间的消息代理）带来的性能影响。我们的实证分析涵盖了众多计算机视觉任务，包括图像分类、分割、检测、深度估计，以及包含多个 DNN 的更复杂处理流水线。我们的结果一致表明，端到端应用性能很容易被数据处理和数据移动功能所主导（中型图像中占端到端延迟的 56%，大型图像中对系统吞吐的影响约为 80%），尽管这些功能在深度学习系统设计中通常被忽视。我们的工作识别了不同应用场景中的重要性能瓶颈，相较此前工作实现了 2.25× 的吞吐提升，并为更全面的深度学习系统设计铺平了道路。

## 英文关键词

DNN server overheads ; computer vision pipeline ; inference serving system ; data movement ; end-to-end latency

## 中文关键词

DNN 服务器开销；计算机视觉流水线；推理服务系统；数据移动；端到端延迟

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
