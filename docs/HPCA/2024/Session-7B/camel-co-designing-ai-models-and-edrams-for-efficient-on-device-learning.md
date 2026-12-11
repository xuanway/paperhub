---
title: "CAMEL: Co-Designing AI Models and eDRAMs for Efficient On-Device Learning"
description: "HPCA 2024 · IoT/Edge"
tags:
  - "HPCA2024"
  - "IoT/Edge"
---

# CAMEL: Co-Designing AI Models and eDRAMs for Efficient On-Device Learning

**作者：** Sai Qian Zhang（New York University）；Thierry Tambe, Nestor Cuevas, Gu-Yeon Wei, David Brooks（Harvard University）

**会议：** HPCA 2024，pp. 861–875；[DOI](https://doi.org/10.1109/HPCA57654.2024.00071)

---

## 中文标题

CAMEL：协同设计 AI 模型与 eDRAM 以实现高效端侧学习

## 英文摘要

On-device learning allows AI models to adapt to user data, thereby enhancing service quality on edge platforms. However, training AI on resource-limited devices poses significant challenges due to the demanding computing workload and the substantial memory consumption and data access required by deep neural networks (DNNs). To address these issues, we propose utilizing embedded dynamic random-access memory (eDRAM) as the primary storage medium for transient training data. In comparison to static random-access memory (SRAM), eDRAM provides higher storage density and lower leakage power, resulting in reduced access cost and power leakage. Nevertheless, to maintain the integrity of the stored data, periodic power-hungry refresh operations could potentially degrade system performance. To minimize the occurrence of expensive eDRAM refresh operations, it is beneficial to shorten the lifetime of stored data during the training process. To achieve this, we adopt the principles of algorithm and hardware co-design, introducing a family of reversible DNN architectures that effectively decrease data lifetime and storage costs throughout training. Additionally, we present a highly efficient on-device training engine named CAMEL, which leverages eDRAM as the primary on-chip memory. This engine enables efficient on-device training with significantly reduced memory usage and off-chip DRAM traffic while maintaining superior training accuracy. We evaluate our CAMEL system on multiple DNNs with different datasets, demonstrating a 2.5× speedup of the training process and 2.8× training energy savings than the other baseline hardware platforms.

## 中文摘要

端侧学习使 AI 模型能够适应用户数据，从而提升边缘平台上的服务质量。然而，由于深度神经网络（DNN）计算负载繁重、内存消耗与数据访问量巨大，在资源受限设备上训练 AI 面临重大挑战。为解决这些问题，我们提出采用嵌入式动态随机存取存储器（eDRAM）作为暂态训练数据的主要存储介质。相比静态随机存取存储器（SRAM），eDRAM 具有更高的存储密度与更低的漏电功耗，从而降低访问成本与功耗漏失。不过，为维护所存数据的完整性，周期性的高功耗刷新操作可能降低系统性能。为尽量减少昂贵的 eDRAM 刷新操作，缩短训练过程中所存数据的生命周期是有益的。为此，我们采用算法与硬件协同设计的原则，引入一族可逆 DNN 架构，有效降低训练全程的数据生命周期与存储成本。此外，我们提出一种名为 CAMEL 的高效端侧训练引擎，以 eDRAM 作为主要片上内存。该引擎在显著降低内存占用与片外 DRAM 流量的同时保持优异的训练精度，从而实现高效端侧训练。我们在多种 DNN 与不同数据集上评估了 CAMEL 系统，相比其他基线硬件平台取得 2.5× 的训练加速与 2.8× 的训练节能。

## 英文关键词

on-device learning; eDRAM; reversible neural network; algorithm-hardware co-design; memory refresh

## 中文关键词

端侧学习；嵌入式 DRAM；可逆神经网络；算法—硬件协同设计；内存刷新

[返回 Session 7B](index.md) · [HPCA 2024 主页](../index.md)
