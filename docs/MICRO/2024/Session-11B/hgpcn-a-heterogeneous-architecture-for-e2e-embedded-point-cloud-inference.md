---
title: "HgPCN: A Heterogeneous Architecture for E2E Embedded Point Cloud Inference"
description: "MICRO 2024 · Session 11B · HgPCN：面向端到端嵌入式点云推理的异构架构"
tags:
  - "MICRO2024"
  - "Heterogeneous Computing"
  - "Edge AI Service"
  - "Point Cloud Network Inference"
---

# HgPCN: A Heterogeneous Architecture for E2E Embedded Point Cloud Inference

**中文标题：** HgPCN：面向端到端嵌入式点云推理的异构架构

**所属 Session：** [Session 11B](index.md) · [MICRO 2024](../index.md)

**作者：** Yiming Gao, Chao Jiang, Wesley Piard, Xiangru Chen, Bhavesh Patel, Herman Lam

**来源：** MICRO 2024，pp. 1588–1600；[DOI](https://doi.org/10.1109/MICRO61859.2024.00116)

## 英文摘要

Point cloud is an important type of geometric data structure for many embedded applications such as autonomous driving and augmented reality. Current Point Cloud Networks (PCNs) have proven to achieve great success in using inference to perform point cloud analysis, including object part segmentation, shape classification, and so on. However, point cloud applications on the computing edge require more than just the inference step. They require an end-to-end (E2E) processing of the point cloud workloads: pre-processing of raw data, input preparation, and inference to perform point cloud analysis. Current PCN approaches to support end-to-end processing of point cloud workload cannot meet the real-time latency requirement on the edge, i.e., the ability of the AI service to keep up with the speed of raw data generation by 3D sensors. Latency for end-to-end processing of the point cloud workloads stems from two reasons: memory-intensive down-sampling in the pre-processing phase and the data structuring step for input preparation in the inference phase. In this paper, we present HgPCN, an end-to-end heterogeneous architecture for real-time embedded point cloud applications. In HgPCN, we introduce two novel methodologies based on spatial indexing to address the two identified bottlenecks. In the Pre-processing Engine of HgPCN, an Octree-Indexed-Sampling method is used to optimize the memory-intensive down-sampling bottleneck of the pre-processing phase. In the Inference Engine, HgPCN extends a commercial DLA with a customized Data Structuring Unit which is based on a Voxel-Expanded Gathering method to fundamentally reduce the workload of the data structuring step in the inference phase. The initial prototype of HgPCN has been implemented on an Intel PAC (Xeon+FPGA) platform. Four commonly available point cloud datasets were used for comparison, running on three baseline devices: Intel Xeon W-2255, Nvidia Xavier NX Jetson GPU, and Nvidia 4060ti GPU. These point cloud datasets were also run on two existing PCN accelerators for comparison: PointACC and Mesorasi. Our results show that for the inference phase, depending on the dataset size, HgPCN achieves speedup from 1.3× to 10.2× vs. PointACC, 2.2× to 16.5× vs. Mesorasi, and 6.4× to 21× vs. Jetson NX GPU. Along with optimization of the memory-intensive down-sampling bottleneck in pre-processing phase, the overall latency shows that HgPCN can reach the real-time requirement by providing end-to-end service with keeping up with the raw data generation rate.

## 中文摘要

点云是自动驾驶与增强现实等众多嵌入式应用中重要的一类几何数据结构。当前的点云网络（PCN）已被证明能够成功利用推理完成点云分析，包括物体部件分割、形状分类等。然而，计算边缘上的点云应用所需不止推理一步，而需要对点云工作负载进行端到端（E2E）处理：原始数据的预处理、输入准备，以及执行点云分析的推理。当前用于支持点云端到端处理的 PCN 方案无法满足边缘的实时时延要求，即 AI 服务无法跟上三维传感器生成原始数据的速度。点云端到端处理的时延源于两方面：预处理阶段访存密集的降采样，以及推理阶段为准备输入而进行的数据结构化步骤。本文提出 HgPCN——一种面向实时嵌入式点云应用的端到端异构架构。在 HgPCN 中，我们引入两种基于空间索引的新颖方法，以应对上述两个已识别的瓶颈。在 HgPCN 的预处理引擎中，采用八叉树索引采样（Octree-Indexed-Sampling）方法来优化预处理阶段访存密集的降采样瓶颈；在推理引擎中，HgPCN 扩展了一款商用 DLA，加入定制的数据结构化单元，该单元基于体素扩展聚合（Voxel-Expanded Gathering）方法，从根本上减轻推理阶段数据结构化步骤的工作量。HgPCN 的初始原型已在 Intel PAC（Xeon+FPGA）平台上实现。我们使用四个常用的点云数据集进行对比，运行于三款基线设备：Intel Xeon W-2255、Nvidia Xavier NX Jetson GPU 与 Nvidia 4060ti GPU；这些数据集还在两款现有点云加速器（PointACC 与 Mesorasi）上运行以作对比。结果表明，在推理阶段，视数据集规模而定，HgPCN 相比 PointACC 取得 1.3× 至 10.2×、相比 Mesorasi 取得 2.2× 至 16.5×、相比 Jetson NX GPU 取得 6.4× 至 21× 的加速。结合对预处理阶段访存密集降采样瓶颈的优化，整体时延表明 HgPCN 能够跟上原始数据的生成速率，从而以端到端服务满足实时要求。

## 英文关键词

Heterogeneous Computing; Edge AI Service; Point Cloud Network Inference

## 中文关键词

异构计算；边缘 AI 服务；点云网络推理

[返回 Session 11B](index.md) · [MICRO 2024 主页](../index.md)
