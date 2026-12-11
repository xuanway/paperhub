---
title: "DACAPO: Accelerating Continuous Learning in Autonomous Systems for Video Analytics"
description: "ISCA 2024 · Session 10B · DACAPO：加速自主系统中面向视频分析的持续学习"
tags:
  - "ISCA2024"
  - "Continuous Learning"
  - "Video Analytics"
  - "Accelerators"
---

# DACAPO: Accelerating Continuous Learning in Autonomous Systems for Video Analytics

**中文标题：** DACAPO：加速自主系统中面向视频分析的持续学习

**所属 Session：** [Session 10B](index.md) · [ISCA 2024](../index.md)

**作者：** Yoonsung Kim, Changhun Oh, Jinwoo Hwang, Wonung Kim, Seongryong Oh, Yubin Lee, Hardik Sharma, Amir Yazdanbakhsh, Jongse Park

**来源：** ISCA 2024，pp. 1246–1261；[DOI](https://doi.org/10.1109/ISCA59077.2024.00093)

## 英文摘要

Deep neural network (DNN) video analytics is crucial for autonomous systems such as self-driving vehicles, unmanned aerial vehicles (UAVs), and security robots. However, real-world deployment faces challenges due to their limited computational resources and battery power. To tackle these challenges, continuous learning exploits a lightweight "student" model at deployment (inference), leverages a larger "teacher" model for labeling sampled data (labeling), and continuously retrains the student model to adapt to changing scenarios (retraining). This paper highlights the limitations in state-of-theart continuous learning systems: (1) they focus on computations for retraining, while overlooking the compute needs for inference and labeling, (2) they rely on power-hungry GPUs, unsuitable for battery-operated autonomous systems, and (3) they are located on a remote centralized server, intended for multi-tenant scenarios, again unsuitable for autonomous systems due to privacy, network availability, and latency concerns. We propose a hardware-algorithm co-designed solution for continuous learning, DACAPO, that enables autonomous systems to perform concurrent executions of inference, labeling, and retraining in a performant and energy-efficient manner. DACAPO comprises (1) a spatially-partitionable and precision-flexible accelerator enabling parallel execution of kernels on sub-accelerators at their respective precisions, and (2) a spatiotemporal resource allocation algorithm that strategically navigates the resource-accuracy trade-off space, facilitating optimal decisions for resource allocation to achieve maximal accuracy. Our evaluation shows that DACAPO achieves 6.5% and 5.5% higher accuracy than a state-of-theart GPU-based continuous learning systems, Ekya and EOMU, respectively, while consuming 254× less power.

## 中文摘要

深度神经网络（DNN）视频分析对自动驾驶车辆、无人机（UAV）与安保机器人等自主系统至关重要。然而，由于这类系统的计算资源与电池电量有限，实际部署面临挑战。为应对这些挑战，持续学习利用部署阶段（推理）的轻量级「学生」模型，借助更大的「教师」模型为采样数据打标签（标注），并持续重新训练学生模型以适应不断变化的场景（重训练）。本文指出最先进的持续学习系统存在以下局限：（1）它们关注重训练所需的计算，却忽视了推理与标注的计算需求；（2）它们依赖高功耗 GPU，不适合电池供电的自主系统；（3）它们部署在远端集中式服务器上，面向多租户场景，这由于隐私、网络可用性与延迟等方面的顾虑，同样不适合自主系统。我们提出一种面向持续学习的软硬件协同设计解决方案 DACAPO，使自主系统能够以高性能、高能效的方式并发执行推理、标注与重训练。DACAPO 包含：（1）一个可空间划分且精度灵活的加速器，使各内核能在其各自的精度下于子加速器上并行执行；（2）一个时空资源分配算法，能够在资源-精度权衡空间中策略性地导航，从而为资源分配做出最优决策以获得最高精度。评估表明，DACAPO 相比最先进的基于 GPU 的持续学习系统 Ekya 与 EOMU，精度分别高出 6.5% 与 5.5%，而功耗降低 254×。

## 英文关键词

（原文未给出关键词）

## 中文关键词

持续学习；视频分析；加速器；资源分配；能效

[返回 Session 10B](index.md) · [ISCA 2024 主页](../index.md)
