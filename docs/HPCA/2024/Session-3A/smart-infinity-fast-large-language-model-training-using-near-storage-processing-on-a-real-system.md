---
title: "Smart-Infinity: Fast Large Language Model Training using Near-Storage Processing on a Real System"
description: "HPCA 2024 · Computational SSD"
tags:
  - "HPCA2024"
  - "Computational SSD"
---

# Smart-Infinity: Fast Large Language Model Training using Near-Storage Processing on a Real System

**作者：** Hongsun Jang, Jaeyong Song, Jaewon Jung, Jinho Lee（Seoul National University）；Jaeyoung Park（University of Texas at Austin）；Youngsok Kim（Yonsei University）

**会议：** HPCA 2024，pp. 345–360；[DOI](https://doi.org/10.1109/HPCA57654.2024.00034)

---

## 中文标题

Smart-Infinity：在真实系统上利用近存储处理加速大语言模型训练

## 英文摘要

The recent huge advance of Large Language Models (LLMs) is mainly driven by the increase in the number of parameters. This has led to substantial memory capacity requirements, necessitating the use of dozens of GPUs just to meet the capacity. One popular solution to this is storage-offloaded training, which uses host memory and storage as an extended memory hierarchy. However, this obviously comes at the cost of storage bandwidth bottleneck because storage devices have orders of magnitude lower bandwidth compared to that of GPU device memories. Our work, Smart-Infinity, addresses the storage bandwidth bottleneck of storage-offloaded LLM training using near-storage processing devices on a real system. The main component of Smart-Infinity is SmartUpdate, which performs parameter updates on custom near-storage accelerators. We identify that moving parameter updates to the storage side removes most of the storage traffic. In addition, we propose an efficient data transfer handler structure to address the system integration issues for Smart-Infinity. The handler allows overlapping data transfers with fixed memory consumption by reusing the device buffer. Lastly, we propose accelerator-assisted gradient compression/decompression to enhance the scalability of Smart-Infinity. When scaling to multiple near-storage processing devices, the write traffic on the shared channel becomes the bottleneck. To alleviate this, we compress the gradients on the GPU and decompress them on the accelerators. It provides further acceleration from reduced traffic. As a result, Smart-Infinity achieves a significant speedup compared to the baseline. Notably, Smart-Infinity is a ready-to-use approach that is fully integrated into PyTorch on a real system. The implementation of Smart-Infinity is available at https://github.com/AIS-SNU/smart-infinity.

## 中文摘要

大语言模型（LLM）近来的巨大进展主要由参数数量的增长驱动。这带来了庞大的内存容量需求，仅为满足容量就需要动用数十块 GPU。一种流行的应对方案是存储卸载式训练，即把主机内存与存储用作扩展的内存层次。然而这显然以存储带宽瓶颈为代价，因为存储设备的带宽比 GPU 设备内存低若干数量级。我们的工作 Smart-Infinity 在真实系统上利用近存储处理设备，解决存储卸载式 LLM 训练的存储带宽瓶颈。Smart-Infinity 的主要组件是 SmartUpdate，它在定制的近存储加速器上执行参数更新。我们指出，把参数更新移到存储侧可消除大部分存储流量。此外，我们提出一种高效的数据传输处理结构，以解决 Smart-Infinity 的系统集成问题；该结构通过复用设备缓冲区，在固定内存消耗下实现数据传输重叠。最后，我们提出加速器辅助的梯度压缩/解压缩，以增强 Smart-Infinity 的可扩展性。当扩展到多个近存储处理设备时，共享通道上的写流量成为瓶颈；为此我们在 GPU 端压缩梯度、在加速器端解压缩，借助流量减少获得进一步加速。结果是，Smart-Infinity 相比基线取得显著加速。值得注意的是，Smart-Infinity 是一种可直接使用的方案，已在真实系统上完整集成进 PyTorch。其实现见 https://github.com/AIS-SNU/smart-infinity。

## 英文关键词

Processing in-memory/near-memory/in-cache; FPGA: Architectures and accelerators; Large Language Models (LLMs)

## 中文关键词

存内/近存/缓存内处理；FPGA 架构与加速器；大语言模型

[返回 Session 3A](index.md) · [HPCA 2024 主页](../index.md)
