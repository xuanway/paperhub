---
title: "CamPU: A Multi-Camera Processing Unit for Deep Learning-based 3D Spatial Computing Systems"
description: "MICRO 2024 · Session 1B · CamPU：面向深度学习三维空间计算系统的多相机处理单元"
tags:
  - "MICRO2024"
  - "3D Spatial Computing"
  - "Multi-Camera System"
  - "Hardware Accelerator"
---

# CamPU: A Multi-Camera Processing Unit for Deep Learning-based 3D Spatial Computing Systems

**中文标题：** CamPU：面向深度学习三维空间计算系统的多相机处理单元

**所属 Session：** [Session 1B](index.md) · [MICRO 2024](../index.md)

**作者：** Dongseok Im, Hoi-Jun Yoo

**来源：** MICRO 2024，pp. 50–63；[DOI](https://doi.org/10.1109/MICRO61859.2024.00014)

## 英文摘要

A 3D spatial computing system that understands a surrounding environment and interacts with real-world objects has emerged with the development of deep learning technologies. A multi-camera system captures a surrounding view of a scene using multiple cameras, and a deep neural network (DNN) system extracts semantic features from multi-camera images and provides useful information to users. However, processing a multi-camera system requires massive memory accesses as the number of cameras increases while processing a DNN system can improve throughput by exploiting batch processing. This performance gap limits the overall performance of 3D spatial computing systems. To solve this problem, a multi-camera processing unit (CamPU) is proposed. CamPU exploits the inter- and intra-data reuse methods on multi-camera images, minimizing memory accesses for image projection. Moreover, the out-of-order image projection unit with cache memory is designed to increase multi-image projection throughput by avoiding redundant cache accesses and hiding the latency of high-level memory accesses. Lastly, the overlap-aware blending unit speeds up image blending by efficiently handling overlapping regions between adjacent images. The CamPU architecture is evaluated through RTL-level simulation, and the CamPU-integrated DNN platform provides a comprehensive analysis of end-to-end multi-camera deep learning-based 3D spatial systems. Finally, CamPU speedups the overall system performance 2.9× faster than an NVIDIA RTX2080Ti GPU platform.

## 中文摘要

随着深度学习技术的发展，出现了能够理解周围环境并与真实世界物体交互的三维空间计算系统。多相机系统通过多台相机采集场景的环视视图，深度神经网络（DNN）从中提取语义特征并向用户提供有用信息。然而，相机数量增加会使多相机处理产生海量内存访问，而 DNN 处理又可借助批处理提升吞吐，两者之间的性能落差制约了三维空间计算系统的整体性能。为此，本文提出多相机处理单元 CamPU。CamPU 利用多相机图像上的数据间（inter-）与数据内（intra-）复用方法，最大限度减少图像投影所需的内存访问；同时设计了带缓存内存的乱序图像投影单元，通过避免冗余缓存访问、隐藏高层内存访问时延来提升多图投影吞吐；最后，重叠感知融合单元通过高效处理相邻图像间的重叠区域来加速图像融合。本文通过 RTL 级仿真评估 CamPU 架构，集成了 CamPU 的 DNN 平台给出了端到端多相机深度学习三维空间系统的综合分析。最终，CamPU 使整体系统性能相比 NVIDIA RTX2080Ti GPU 平台加速 2.9 倍。

## 英文关键词

3D spatial computing accelerator; 360° RGB-D generation; multi-camera system; low-latency hardware architecture; image projection unit; image blending unit; cache memory

## 中文关键词

三维空间计算加速器；360° RGB-D 生成；多相机系统；低时延硬件架构；图像投影单元；图像融合单元；缓存内存

[返回 Session 1B](index.md) · [MICRO 2024 主页](../index.md)
