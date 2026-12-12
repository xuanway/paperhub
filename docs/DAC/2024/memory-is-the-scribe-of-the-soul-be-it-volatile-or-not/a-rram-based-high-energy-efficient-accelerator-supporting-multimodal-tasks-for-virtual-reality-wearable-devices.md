---
title: "A RRAM-based High Energy-efficient Accelerator Supporting Multi-modal Tasks for Virtual Reality Wearable Devices"
description: "DAC 2024 · "Memory Is the Scribe of the Soul" Be It Volatile or Not · 面向虚拟现实可穿戴设备的基于 RRAM 的多模态任务高能效加速器"
tags:
  - "DAC2024"
  - "Multi-modal Tasks"
  - "RRAM-SRAM Hybrid Memory"
  - "Early Exit Detector"
---

# A RRAM-based High Energy-efficient Accelerator Supporting Multi-modal Tasks for Virtual Reality Wearable Devices

**中文标题：** 面向虚拟现实可穿戴设备的基于 RRAM 的多模态任务高能效加速器

**所属 Session：** ["Memory Is the Scribe of the Soul" Be It Volatile or Not](index.md) · [DAC 2024](../index.md)

**作者：** Xin Zhao, Zhicheng Hu, Zilong Guo, Haodong Fan, Xi Yang, Jing Zhou, Liang Chang

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a37；[DOI](https://doi.org/10.1145/3649329.3658474)

## 英文摘要

Virtual reality (VR) wearable devices can achieve immersive entertainment by fusing multi-modal tasks from various senses. However, constrained by the short battery life and limited hardware resources of the VR devices, running multiple tasks simultaneously with different modals is difficult. In this paper, we propose an energy-efficient accelerator that supports Multi-modal Tasks for VR devices, namely MTVR. We present a multi-task computing solution based on the flexible multi-task computing core design and efficient computing unit allocation strategy, which simultaneously achieves efficient work of multi-modal tasks. We design an early exit detector to skip invalid calculations, greatly saving energy. In addition, a fine-grained tiny value skip method at multiplier and adder levels is proposed to save energy further. We provide a hybrid RRAM and SRAM memory access scheme, reducing the external memory access (EMA). Through experimental evaluation, the multi-task computing core achieves an average computational utilization of 95%. When the invalid input ratio is 90%, energy saving brought by the early exit detector can reach 88%. The tiny value skip method further achieved 13% energy saving. Hybrid memory access scheme obtains 98.9% EMA reduction. We deployed the MTVR accelerator in FPGA and self-designed RRAM, achieving energy efficiency of 3.6 TOPS/W, higher than other single-task accelerators.

## 中文摘要

虚拟现实（VR）可穿戴设备能够通过融合来自多种感官的多模态任务实现沉浸式娱乐。然而，受限于 VR 设备电池续航短、硬件资源有限，同时运行多个不同模态的任务十分困难。本文提出一种面向 VR 设备、支持多模态任务的节能加速器，即 MTVR。我们提出一种基于灵活的多任务计算核心设计与高效计算单元分配策略的多任务计算方案，可同时实现多模态任务的高效运行。我们设计了一个提前退出检测器以跳过无效计算，从而大幅节省能耗。此外，我们提出在乘法器与加法器层面的细粒度微小值跳过方法，进一步节省能耗。我们提供一种 RRAM 与 SRAM 的混合访存方案，减少外部访存（EMA）。通过实验评估，多任务计算核心实现了平均 95% 的计算利用率。当无效输入比例为 90% 时，提前退出检测器带来的能耗节省可达 88%。微小值跳过方法进一步实现了 13% 的能耗节省。混合访存方案获得了 98.9% 的 EMA 降低。我们将 MTVR 加速器部署在 FPGA 与自主设计的 RRAM 上，实现了 3.6 TOPS/W 的能效，高于其它单任务加速器。

## 英文关键词

Multi-modal Tasks ; RRAM-SRAM Hybrid Memory ; Early Exit Detector ; Virtual Reality Wearable Devices ; Multi-task Computing Core

## 中文关键词

多模态任务；RRAM-SRAM 混合存储；提前退出检测器；虚拟现实可穿戴设备；多任务计算核心

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
