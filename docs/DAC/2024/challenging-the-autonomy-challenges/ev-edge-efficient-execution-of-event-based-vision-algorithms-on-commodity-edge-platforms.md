---
title: "Ev-Edge: Efficient Execution of Event-based Vision Algorithms on Commodity Edge Platforms"
description: "DAC 2024 · Challenging the Autonomy Challenges · Ev-Edge：在商用边缘平台上高效执行基于事件的视觉算法"
tags:
  - "DAC2024"
  - "event cameras"
  - "spiking neural networks"
  - "sparse frames"
---

# Ev-Edge: Efficient Execution of Event-based Vision Algorithms on Commodity Edge Platforms

**中文标题：** Ev-Edge：在商用边缘平台上高效执行基于事件的视觉算法

**所属 Session：** [Challenging the Autonomy Challenges](index.md) · [DAC 2024](../index.md)

**作者：** Shrihari Sridharan, Surya Selvam, Kaushik Roy, Anand Raghunathan

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a336；[DOI](https://doi.org/10.1145/3649329.3655966)

## 英文摘要

Event cameras have emerged as a promising sensing modality for autonomous navigation systems, owing to their high temporal resolution, high dynamic range and negligible motion blur. To achieve the best performance across a range of vision tasks using the asynchronous temporal event streams from such sensors, recent research has shown that a mix of Artificial Neural Networks (ANNs), Spiking Neural Networks (SNNs), as well as hybrid SNN-ANN algorithms are desirable. However, we observe that such workloads achieve poor utilization and performance on commodity edge platforms which feature heterogeneous processing elements such as CPUs, GPUs and neural accelerators. This is due to the mismatch between the irregular nature of event streams and diverse characteristics of algorithms on the one hand and the underlying hardware platform on the other. We propose Ev-Edge, a framework that contains three key optimizations to boost the performance of event-based vision algorithms on edge platforms: (1) An Event2Sparse Frame converter directly transforms raw event streams into sparse frames, enabling the use of sparse libraries with minimal encoding overheads (2) A Dynamic Sparse Frame Aggregator merges sparse frames at runtime by trading off the temporal granularity of events and computational demand, thereby improving hardware utilization, and (3) A Network Mapper maps concurrently executing tasks to different processing elements while also selecting layer precision while considering both compute and communication overheads. On several state-ofart networks for a range of autonomous navigation tasks, Ev-Edge achieves 1.28x-2.05x improvements in latency and 1.23x-2.15x in energy over an all-GPU implementation on the NVIDIA Jetson Xavier AGX platform for single-task execution scenarios. Ev-Edge also achieves 1.43x-1.81x latency improvements over round-robin scheduling methods in multi-task execution scenarios.

## 中文摘要

由于其高时间分辨率、高动态范围以及可忽略的运动模糊，事件相机已成为自主导航系统中一种极具前景的传感模态。为了在此类传感器产生的异步时间事件流上取得各类视觉任务的最佳性能，近期研究表明，将人工神经网络（ANN）、脉冲神经网络（SNN）以及 SNN-ANN 混合算法结合使用是可取的。然而，我们观察到，此类负载在具备 CPU、GPU 与神经网络加速器等异构处理单元的商用边缘平台上利用率与性能都很差。这是由于一方面事件流的不规则特性与算法的多样特性，另一方面底层硬件平台之间存在失配。我们提出 Ev-Edge，一个包含三项关键优化的框架，用于在边缘平台上提升基于事件的视觉算法性能：（1）Event2Sparse Frame 转换器将原始事件流直接转换为稀疏帧，从而能够以极小的编码开销使用稀疏库；（2）动态稀疏帧聚合器（Dynamic Sparse Frame Aggregator）在运行时通过在事件的时间粒度与计算需求之间权衡来合并稀疏帧，从而提升硬件利用率；（3）网络映射器（Network Mapper）将并发执行的任务映射到不同的处理单元，同时在兼顾计算与通信开销的前提下选择层精度。在一系列自主导航任务的多个最先进网络上，Ev-Edge 在 NVIDIA Jetson Xavier AGX 平台上相比全 GPU 实现，在单任务执行场景下取得了 1.28×–2.05× 的延迟改进和 1.23×–2.15× 的能耗改进。在多任务执行场景下，Ev-Edge 相比轮询调度方法还取得了 1.43×–1.81× 的延迟改进。

## 英文关键词

event cameras ; spiking neural networks ; sparse frames ; edge platforms ; network mapping

## 中文关键词

事件相机；脉冲神经网络；稀疏帧；边缘平台；网络映射

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
