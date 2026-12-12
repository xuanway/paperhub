---
title: "Marple: Scalable Spike Sorting for Untethered Brain-Machine Interfacing"
description: "ASPLOS 2024 · Session 9A · Marple：面向无束缚脑机接口的可扩展脉冲分选"
tags:
  - "ASPLOS2024"
  - "Spike Sorting"
  - "Computational Neuroscience"
---

# Marple: Scalable Spike Sorting for Untethered Brain-Machine Interfacing

**中文标题：** Marple：面向无束缚脑机接口的可扩展脉冲分选

**所属 Session：** [Session 9A](index.md) · [ASPLOS 2024](../index.md)

**作者：** Eugene Sha, Andy Liu, Kareem Ibrahim, Mostafa Mahmoud, Christina Giannoula, Ameer Abdelhadi, Andreas Moshovos

**来源：** ASPLOS 2024 第 2 卷，pp. 666–682；[DOI](https://doi.org/10.1145/3620665.3640357)

## 英文摘要

Spike sorting is the process of parsing electrophysiological signals from neurons to identify if, when, and which particular neurons fire. Spike sorting is a particularly difficult task in computational neuroscience due to the growing scale of recording technologies and complexity in traditional spike sorting algorithms. Previous spike sorters can be divided into software-based and hardware-based solutions. Software solutions are highly accurate but operate on recordings after-the-fact, and often require utilization of high-power GPUs to process in a timely fashion, and they cannot be used in portable applications. Hardware solutions suffer in terms of accuracy due to the simplification of mechanisms for implementation’s sake and process only up to 128 inputs. This work answers the question: “How much computation power and memory storage is needed to sort spikes from 1000s of channels to keep up with advances in probe technology?” We analyze the computational and memory requirements for modern software spike sorters to identify their potential bottlenecks – namely in the template memory storage. We architect Marple, a highly optimized hardware pipeline for spike sorting which incorporates a novel mechanism to reduce the template memory storage from 8 – 11x. Marple is scalable, uses a flexible vector-based back-end to perform neuron identification, and a fixed-function front-end to filter the incoming streams into areas of interest. The implementation is projected to use just 79mW in 7nm, when spike sorting 10K channels at peak activity. We further demonstrate, for the first time, a machine learning replacement for the template matching stage.

## 中文摘要

脉冲分选是从神经元电生理信号中解析信号，以识别特定神经元是否放电、何时放电以及是哪些神经元放电的过程。由于记录技术的规模不断增长以及传统脉冲分选算法的复杂性，脉冲分选在计算神经科学中是一项特别困难的任务。此前的脉冲分选器可分为基于软件的方案和基于硬件的方案。软件方案精度很高，但只对记录做事后处理，且通常需要使用高功耗 GPU 才能及时处理，因此无法用于便携式应用。硬件方案由于为便于实现而简化了机制，在精度上有所欠缺，且最多只能处理 128 个输入。本工作回答了这样一个问题：「要对数千（1000s）个通道进行脉冲分选以跟上探针技术的进步，需要多少计算能力和存储？」我们分析了现代软件脉冲分选器的计算和存储需求，以识别其潜在瓶颈——即模板存储。我们设计了 Marple，一个高度优化的脉冲分选硬件流水线，它引入了新的机制，可将模板存储减少 8 – 11 倍。Marple 具有可扩展性，使用灵活的基于向量的后端进行神经元识别，并使用固定功能前端将输入流过滤到感兴趣区域。预计其在 7nm 工艺下仅消耗 79mW，即可在峰值活动时对 10K 通道进行脉冲分选。我们进一步首次展示了用机器学习替代模板匹配阶段。

## 英文关键词

Spike Sorting ; Computational Neuroscience

## 中文关键词

脉冲分选；计算神经科学

[返回 Session 9A](index.md) · [ASPLOS 2024 主页](../index.md)