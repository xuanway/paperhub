---
title: "gVulkan: Scalable GPU Pooling for Pixel-Grained Rendering in Ray Tracing"
description: "ATC 2024 · Hardware · gVulkan：面向光线追踪中像素粒度渲染的可扩展 GPU 池化"
tags:
  - "ATC2024"
  - "ray tracing"
  - "GPU pooling"
  - "Split Frame Rendering"
---

# gVulkan: Scalable GPU Pooling for Pixel-Grained Rendering in Ray Tracing

**中文标题：** gVulkan：面向光线追踪中像素粒度渲染的可扩展 GPU 池化

**所属 Session：** [Hardware](index.md) · [ATC 2024](../index.md)

**作者：** Yicheng Gu, Yun Wang, Yunfan Sun, Yuxin Xiang, Yufan Jiang, Xuyan Hu, Zhengwei Qi, Haibing Guan

**来源：** ATC 2024，pp. 1151–1166；[官方页面](https://www.usenix.org/conference/atc24/presentation/gu-yicheng)

## 英文摘要

Ray tracing rendering technology enhances scene realism and offers immersive experiences. However, it demands significant computational resources to trace and compute light-object interactions. As a result, traditional local GPU rendering might not meet the demands for high image quality and low latency. Moreover, many applications are tailored to utilize the resources of a single GPU, limiting their capacity to increase computational power through additional GPUs. This paper presents gVulkan, the first transparent multiGPU acceleration rendering solution for Vulkan-based ray tracing. To address the bottleneck caused by limited local GPU resources, gVulkan can offload ray tracing rendering to the cloud via API-forwarding. In the cloud, gVulkan employs Split Frame Rendering (SFR) to enable an arbitrary number of GPUs to accelerate rendering in parallel, while dynamically self-rebalancing the workload at a pixel-grained level across GPUs. Experiments demonstrate that gVulkan can accelerate Vulkan-based ray tracing programs in an application-unaware manner. By dynamically rebalancing each GPU's workload, gVulkan achieves good linearity with 3.81× speedup across 4 GPUs on average.

## 中文摘要

光线追踪渲染技术增强了场景真实感并带来沉浸式体验。然而，它需要大量计算资源来追踪并计算光与物体的交互。因此，传统的本地 GPU 渲染可能无法满足高画质与低延迟的需求。此外，许多应用是为使用单块 GPU 的资源而定制的，限制了它们通过增加 GPU 来提升算力的能力。本文提出 gVulkan，首个面向基于 Vulkan 的光线追踪的透明多 GPU 加速渲染方案。为解决本地 GPU 资源有限造成的瓶颈，gVulkan 可以通过 API 转发将光线追踪渲染卸载到云端。在云端，gVulkan 采用分帧渲染（SFR）使任意数量的 GPU 能够并行加速渲染，同时在各 GPU 之间以像素粒度动态自我再平衡负载。实验表明，gVulkan 能以应用无感的方式加速基于 Vulkan 的光线追踪程序。通过对每块 GPU 的负载进行动态再平衡，gVulkan 在 4 块 GPU 上平均取得 3.81× 加速，呈现出良好的线性度。

## 英文关键词

ray tracing ; GPU pooling ; Split Frame Rendering ; API-forwarding ; pixel-grained workload rebalancing

## 中文关键词

光线追踪；GPU 池化；分帧渲染；API 转发；像素粒度负载再平衡

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
