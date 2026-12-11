---
title: "Fusion-3D: Integrated Acceleration for Instant 3D Reconstruction and Real-Time Rendering"
description: "MICRO 2024 · Session 1B · Fusion-3D：面向即时三维重建与实时渲染的集成加速"
tags:
  - "MICRO2024"
  - "Neural Rendering"
  - "NeRF"
  - "Accelerator"
---

# Fusion-3D: Integrated Acceleration for Instant 3D Reconstruction and Real-Time Rendering

**中文标题：** Fusion-3D：面向即时三维重建与实时渲染的集成加速

**所属 Session：** [Session 1B](index.md) · [MICRO 2024](../index.md)

**最佳论文相关信息：** Best Paper Award（最佳论文奖）；官方评语：“Compelling End to end demonstration of an emerging application of importance” · [官方日程](https://www.microarch.org/micro57/program/)

**作者：** Sixu Li, Yang Zhao, Chaojian Li, Bowei Guo, Jingqun Zhang, Wenbo Zhu, Zhifan Ye, Cheng Wan, Yingyan (Celine) Lin

**来源：** MICRO 2024，pp. 78–91；[DOI](https://doi.org/10.1109/MICRO61859.2024.00016)

## 英文摘要

Recent breakthroughs in Neural Radiance Field (NeRF) based 3D reconstruction and rendering have spurred the possibility of immersive experiences in augmented and virtual reality (AR/VR). However, current NeRF acceleration techniques are still inadequate for real-world AR/VR applications due to: 1) the lack of end-to-end pipeline acceleration support, which causes impractical off-chip bandwidth demands for edge devices, and 2) limited scalability in handling large-scale scenes. To tackle these limitations, we have developed an end-to-end, scalable 3D acceleration framework called Fusion-3D, capable of instant scene reconstruction and real-time rendering. Fusion-3D achieves these goals through two key innovations: 1) an optimized end-to-end processor for all three stages of the NeRF pipeline, featuring dynamic scheduling and hardware-aware sampling in the first stage, and a shared, reconfigurable pipeline with mixed-precision arithmetic in the second and third stages; 2) a multi-chip architecture for handling large-scale scenes, integrating a three-level hierarchical tiling scheme that minimizes inter-chip communication and balances workloads across chips. Extensive experiments validate the effectiveness of Fusion-3D in facilitating real-time, energy-efficient 3D reconstruction and rendering. Specifically, we tape out a prototype chip in 28nm CMOS to evaluate the effectiveness of the proposed end-to-end processor. Extensive simulation based on the on-silicon measurements demonstrates a 2.5× and 6× throughput improvement in training and inference, respectively, compared to state-of-the-art accelerators. Furthermore, to assess the multi-chip architecture, we integrate four chips into a single PCB as a prototype. Further simulation results show that the multi-chip system achieves a 7.3× and 6.5× throughput improvement in training and inference, respectively, over the Nvidia 2080Ti GPU. To the best of our knowledge, Fusion-3D is the first to achieve both instant (≤ 2 seconds) 3D reconstruction and real-time (≥ 30 FPS) rendering, while only requiring the bandwidth of the most commonly used USB port (0.625 GB/s, 5 Gbps) in edge devices for off-chip communication.

## 中文摘要

近期基于神经辐射场（NeRF）的三维重建与渲染突破，推动了增强现实与虚拟现实（AR/VR）中沉浸式体验的可能性。然而，现有 NeRF 加速技术仍难以满足真实 AR/VR 应用的需求，原因有二：一是缺乏端到端的流水线加速支持，导致边缘设备面临不切实际的片外带宽需求；二是处理大规模场景时可扩展性有限。为突破这些局限，本文提出端到端、可扩展的三维加速框架 Fusion-3D，能够实现即时场景重建与实时渲染。Fusion-3D 通过两项关键创新达成目标：其一，面向 NeRF 流水线全部三个阶段的优化端到端处理器，第一阶段采用动态调度与硬件感知采样，第二、三阶段采用共享的可重构流水线与混合精度运算；其二，面向大规模场景的多芯片架构，集成三级层次化分块方案，最大限度减少芯片间通信并在各芯片间均衡负载。大量实验验证了 Fusion-3D 在实现实时、高能效三维重建与渲染方面的有效性。具体而言，本文在 28nm CMOS 上流片了原型芯片以评估所提端到端处理器的效果。基于硅上实测的扩展仿真表明，与当前最先进的加速器相比，训练与推理吞吐分别提升 2.5× 与 6×。此外，为评估多芯片架构，本文将四颗芯片集成到单块 PCB 上构成原型。进一步的仿真结果表明，该多芯片系统相比 Nvidia 2080Ti GPU 在训练与推理上分别取得 7.3× 与 6.5× 的吞吐提升。据我们所知，Fusion-3D 是首个同时实现即时（≤ 2 秒）三维重建与实时（≥ 30 FPS）渲染的方案，且片外通信仅需边缘设备中最常用的 USB 端口带宽（0.625 GB/s，5 Gbps）。

## 英文关键词

Neural Rendering; VLSI; Accelerator

## 中文关键词

神经渲染；超大规模集成电路；加速器

[返回 Session 1B](index.md) · [MICRO 2024 主页](../index.md)
