---
title: "RT-MDM: Real-Time Scheduling Framework for Multi-DNN on MCU Using External Memory"
description: "DAC 2024 · Empowering Edge Intelligence: When IoT Devices Meet AI · RT-MDM：在 MCU 上使用外部内存的多 DNN 实时调度框架"
tags:
  - "DAC2024"
  - "real-time scheduling"
  - "multi-DNN tasks"
  - "microcontroller unit (MCU)"
---

# RT-MDM: Real-Time Scheduling Framework for Multi-DNN on MCU Using External Memory

**中文标题：** RT-MDM：在 MCU 上使用外部内存的多 DNN 实时调度框架

**所属 Session：** [Empowering Edge Intelligence: When IoT Devices Meet AI](index.md) · [DAC 2024](../index.md)

**作者：** Sukmin Kang, Seongtae Lee, Hyunwoo Koo, Hoon Sung Chwa, Jinkyu Lee

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a163；[DOI](https://doi.org/10.1145/3649329.3655681)

## 英文摘要

As the application scope of DNNs executed on microcontroller units (MCUs) extends to time-critical systems, it becomes important to ensure timing guarantees for increasing demand of DNN inferences. To this end, this paper proposes RT-MDM, the first Real-Time scheduling framework for Multiple DNN tasks executed on an MCU using external memory. Identifying execution-order dependencies among segmented DNN models and memory requirements for parallel execution subject to the dependencies, we propose (i) a segment-group-based memory management policy that achieves isolated memory usage within a segment group and sharded memory usage across different segment groups, and (ii) an intra-task scheduler specialized for the proposed policy. Implementing RT-MDM on an actual system and optimizing its parameters for DNN segmentation and segment-group mapping, we demonstrate the effectiveness of RT-MDM in accommodating more DNN tasks while providing their timing guarantees.

## 中文摘要

随着在微控制器单元（MCU）上执行的 DNN 应用范围扩展到时间关键型系统，为日益增长的 DNN 推理需求确保时序保证变得十分重要。为此，本文提出 RT-MDM，首个针对在 MCU 上使用外部内存执行的多个 DNN 任务的实时调度框架。在识别分段 DNN 模型之间的执行顺序依赖关系以及在依赖约束下并行执行的内存需求后，我们提出：（i）基于段组的存储管理策略，在段组内部实现隔离的内存使用，在不同段组之间实现分片的内存使用；（ii）专为该策略设计的任务内调度器。我们在实际系统上实现 RT-MDM，并针对 DNN 分段和段组映射优化其参数，验证了 RT-MDM 在容纳更多 DNN 任务并同时为其提供时序保证方面的有效性。

## 英文关键词

real-time scheduling ; multi-DNN tasks ; microcontroller unit (MCU) ; external memory ; segment-group memory management

## 中文关键词

实时调度；多 DNN 任务；微控制器单元（MCU）；外部内存；段组存储管理

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
