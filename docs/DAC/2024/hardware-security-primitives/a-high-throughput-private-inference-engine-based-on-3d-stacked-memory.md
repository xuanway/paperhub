---
title: "A High-Throughput Private Inference Engine Based on 3D Stacked Memory"
description: "DAC 2024 · Hardware Security Primitives · 一种基于 3D 堆叠存储的高吞吐隐私推理引擎"
tags:
  - "DAC2024"
  - "Homomorphic encryption"
  - "accelerator"
  - "private inference"
---

# A High-Throughput Private Inference Engine Based on 3D Stacked Memory

**中文标题：** 一种基于 3D 堆叠存储的高吞吐隐私推理引擎

**所属 Session：** [Hardware Security Primitives](index.md) · [DAC 2024](../index.md)

**作者：** Zhaohui Chen, Ling Liang, Qi Liu, Zhirui Li, Fahong Zhang, Yanheng Lu, Zhen Gu

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a151；[DOI](https://doi.org/10.1145/3649329.3657375)

## 英文摘要

Fully Homomorphic Encryption (FHE) enables unlimited computation depth, allowing privacy-enhanced neural network inference tasks directly on the ciphertext. However, existing FHE architectures suffer from the memory access bottleneck. This work proposes a High-throughput FHE engine for private inference (PI) based on 3D stacked memory (H3). H3 adopts the software-hardware co-design that dynamically adjusts the polynomial decomposition during the PI process to minimize the computation and storage overhead at a fine granularity. With 3D hybrid bonding, H3 integrates a logic die with a multi-layer embedded DRAM, routing data efficiently to the processing unit array through an efficient broadcast mechanism. H3 consumes 192mm2 when implemented using a 28nm logic process. It achieves 1.36 million LeNet-5 or 920 ResNet-20 PI per minute, surpassing existing 7nm accelerators by 52%. This demonstrates that 3D memory is a promising technology to promote the performance of FHE.

## 中文摘要

全同态加密（FHE）支持无限的计算深度，使隐私增强的神经网络推理任务可直接在密文上进行。然而，现有的 FHE 架构受制于内存访问瓶颈。本工作提出一种基于 3D 堆叠存储的高吞吐 FHE 引擎（H3），用于隐私推理（PI）。H3 采用软硬件协同设计，在 PI 过程中动态调整多项式分解，以细粒度方式最小化计算与存储开销。借助 3D 混合键合（hybrid bonding），H3 将一个逻辑裸片与多层嵌入式 DRAM 集成在一起，并通过高效的广播机制将数据高效地路由到处理单元阵列。H3 采用 28nm 逻辑工艺实现时占用 192mm2。它每分钟可完成 1.36 百万次 LeNet-5 或 920 次 ResNet-20 的 PI，超越现有 7nm 加速器 52%。这表明 3D 存储是提升 FHE 性能的一项有前景的技术。

## 英文关键词

Homomorphic encryption ; accelerator ; private inference ; 3D stacked memory ; hybrid bonding

## 中文关键词

同态加密；加速器；隐私推理；3D 堆叠存储；混合键合

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
