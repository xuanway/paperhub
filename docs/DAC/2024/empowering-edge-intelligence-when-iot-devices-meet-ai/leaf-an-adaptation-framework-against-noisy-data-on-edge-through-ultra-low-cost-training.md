---
title: "LEAF: An Adaptation Framework against Noisy Data on Edge through Ultra Low-Cost Training"
description: "DAC 2024 · Empowering Edge Intelligence: When IoT Devices Meet AI · LEAF：一种通过超低成本训练在边缘侧对抗噪声数据的自适应框架"
tags:
  - "DAC2024"
  - "data degradation"
  - "on-device learning"
  - "low-cost training"
---

# LEAF: An Adaptation Framework against Noisy Data on Edge through Ultra Low-Cost Training

**中文标题：** LEAF：一种通过超低成本训练在边缘侧对抗噪声数据的自适应框架

**所属 Session：** [Empowering Edge Intelligence: When IoT Devices Meet AI](index.md) · [DAC 2024](../index.md)

**作者：** Zihan Xia, Jinwook Kim, Mingu Kang

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a160；[DOI](https://doi.org/10.1145/3649329.3656256)

## 英文摘要

The deployment of machine learning in real-life computer vision applications is often subject to the degraded input data by various noise sources and time-varying conditions. Continual re-training is one potential solution to adapt to the real-time noise sources and achieve the target performance. However, this approach requires massive computing complexity for the training, particularly demanding on resource-constrained edge devices. To address this challenge, for the first time, we present a hardware-efficient framework named LEAF, tailored for the adaptation to degraded images (ADI) scenario. Leveraging both qualitative and quantitative profiling of CNN dynamics when operating on degraded images, we propose two techniques: 1) selective experience replay (SER)-based unimportant image skipping to reduce both the forward pass (FwP) and backward pass (BwP) costs, and 2) pseudo noise dithering (PND)-assisted extremely low precision quantization (3/4-bit) for error gradients to enable nearly full integer computing. Extensive experiments on CIFAR10 and Tiny ImageNet datasets employing VGGNet and ResNet, along with five different types of image degradations with varying strengths demonstrate virtually no accuracy degradation (< 0.5%) at 3/4-bits with 3.64 ∼ 8.40× reduced forward and backward processing.

## 中文摘要

在实际计算机视觉应用中部署机器学习时，输入数据常常因各种噪声源和时变条件而退化。持续重训练是适应实时噪声源并达到目标性能的一种可行方案。然而，该方法需要巨大的训练计算复杂度，对资源受限的边缘设备尤其苛刻。为应对这一挑战，我们首次提出一个硬件高效的框架，名为 LEAF，专为退化图像自适应（ADI）场景而设计。借助对 CNN 在退化图像上运行时的定性和定量分析，我们提出两项技术：1）基于选择性经验回放（SER）的不重要图像跳过来降低前向传播（FwP）和反向传播（BwP）开销；2）伪噪声抖动（PND）辅助的误差梯度极低精度量化（3/4-bit），以实现近乎全整数的计算。在 CIFAR10 和 Tiny ImageNet 数据集上，使用 VGGNet 和 ResNet，并针对五种不同强度和类型的图像退化进行的广泛实验表明，在 3/4-bit 下精度几乎无退化（< 0.5%），同时前向和反向处理减少 3.64 ∼ 8.40×。

## 英文关键词

data degradation ; on-device learning ; low-cost training ; selective experience replay ; low precision quantization

## 中文关键词

数据退化；端侧学习；低成本训练；选择性经验回放；低精度量化

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
