---
title: "Efficient Memory Integration: MRAM-SRAM Hybrid Accelerator for Sparse On-Device Learning"
description: "DAC 2024 · Where Processing-in-Memory Fits Best in the System · 高效内存集成：面向稀疏端侧学习的 MRAM-SRAM 混合加速器"
tags:
  - "DAC2024"
  - "process-in-memory (PIM)"
  - "MRAM-SRAM hybrid"
  - "N:M structured sparsity"
---

# Efficient Memory Integration: MRAM-SRAM Hybrid Accelerator for Sparse On-Device Learning

**中文标题：** 高效内存集成：面向稀疏端侧学习的 MRAM-SRAM 混合加速器

**所属 Session：** [Where Processing-in-Memory Fits Best in the System](index.md) · [DAC 2024](../index.md)

**作者：** Fan Zhang, Amitesh Sridharan, Wilman Tsai, Yiran Chen, Shan X. Wang, Deliang Fan

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a182；[DOI](https://doi.org/10.1145/3649329.3657390)

## 英文摘要

With the prosperous development of Deep Neural Network (DNNs), numerous Process-In-Memory (PIM) designs have emerged to accelerate DNN models with exceptional throughput and energyefficiency. PIM accelerators based on Non-Volatile Memory (NVM) or volatile memory offer distinct advantages for computational efficiency and performance. NVM based PIM accelerators, demonstrated success in DNN inference, face limitations in on-device learning due to high write energy, latency, and instability. Conversely, fast volatile memories, like SRAM, offer rapid read/write operations for DNN training, but suffer from significant leakage currents and large memory footprints. In this paper, for the first time, we present a fully-digital sparse processing in hybrid NVM-SRAM design, synergistically combines the strengths of NVM and SRAM, tailored for on-device continual learning. Our designed NVM and SRAM based PIM circuit macros could support both storage and processing of N:M structured sparsity pattern, significantly improving the storage and computing efficiency. Exhaustive experiments demonstrate that our hybrid system effectively reduces area and power consumption while maintaining high accuracy, offering a scalable and versatile solution for on-device continual learning.

## 中文摘要

随着深度神经网络（DNN）的蓬勃发展，大量存内处理（Process-In-Memory，PIM）设计涌现出来，以出色的吞吐率与能效加速 DNN 模型。基于非易失性存储器（NVM）或易失性存储器的 PIM 加速器在计算效率与性能方面各有独特优势。基于 NVM 的 PIM 加速器在 DNN 推理中已展现出成功，但由于写入能耗高、延迟大以及不稳定性，在端侧学习方面受到限制。相反，像 SRAM 这样的快速易失性存储器为 DNN 训练提供了快速的读写操作，却存在显著的漏电流与较大的存储占用问题。在本文中，我们首次提出了一种全数字稀疏处理混合 NVM-SRAM 设计，协同结合了 NVM 与 SRAM 的优势，专为端侧持续学习量身定制。我们设计的基于 NVM 与 SRAM 的 PIM 电路宏能够同时支持 N:M 结构化稀疏模式的存储与处理，显著提升了存储与计算效率。大量实验表明，我们的混合系统在保持高准确率的同时有效降低了面积与功耗，为端侧持续学习提供了一种可扩展且通用的解决方案。

## 英文关键词

process-in-memory (PIM) ; MRAM-SRAM hybrid ; N:M structured sparsity ; on-device learning ; leakage power

## 中文关键词

存内处理（PIM）；MRAM-SRAM 混合架构；N:M 结构化稀疏；端侧学习；漏电功耗

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
