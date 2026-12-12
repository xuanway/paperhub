---
title: "Explainable-DSE: An Agile and Explainable Exploration of Efficient HW/SW Codesigns of Deep Learning Accelerators Using Bottleneck Analysis"
description: "ASPLOS 2024 · Session 4A · Explainable-DSE：利用瓶颈分析对深度学习加速器高效软硬件协同设计进行敏捷且可解释的探索"
tags:
  - "ASPLOS2024"
  - "design space exploration"
  - "bottleneck analysis"
  - "hardware/software codesign"
---

# Explainable-DSE: An Agile and Explainable Exploration of Efficient HW/SW Codesigns of Deep Learning Accelerators Using Bottleneck Analysis

**中文标题：** Explainable-DSE：利用瓶颈分析对深度学习加速器高效软硬件协同设计进行敏捷且可解释的探索

**所属 Session：** [Session 4A](index.md) · [ASPLOS 2024](../index.md)

**作者：** Shail Dave, Tony Nowatzki, Aviral Shrivastava

**来源：** ASPLOS 2024 第 4 卷，pp. 87–107；[DOI](https://doi.org/10.1145/3623278.3624772)

## 英文摘要

Effective design space exploration (DSE) is paramount for hardware/software codesigns of deep learning accelerators that must meet strict execution constraints. For their vast search space, existing DSE techniques can require excessive trials to obtain a valid and efficient solution because they rely on black-box explorations that do not reason about design inefficiencies. In this paper, we propose Explainable-DSE – a framework for the DSE of accelerator codesigns using bottleneck analysis. By leveraging information about execution costs from bottleneck models, our DSE is able to identify bottlenecks and reason about design inefficiencies, thereby making bottleneck-mitigating acquisitions in further explorations. We describe the construction of bottleneck models for DNN accelerators. We also propose an API for expressing domain-specific bottleneck models and interfacing them with the DSE framework. Acquisitions of our DSE systematically cater to multiple bottlenecks that arise in executions of multi-functional workloads or multiple workloads with diverse execution characteristics. Evaluations for recent computer vision and language models show that Explainable-DSE mostly explores effectual candidates, achieving codesigns of 6× lower latency in 47× fewer iterations vs. non-explainable DSEs using evolutionary or ML-based optimizations. By taking minutes or tens of iterations, it enables opportunities for runtime DSEs.

## 中文摘要

有效的设计空间探索（DSE）对于必须满足严格执行约束的深度学习加速器软硬件协同设计至关重要。由于其搜索空间巨大，现有的 DSE 技术往往需要过多的尝试才能获得有效且高效的解决方案，因为它们依赖黑盒探索，不对设计的低效性进行推理。在本文中，我们提出 Explainable-DSE——一个利用瓶颈分析进行加速器协同设计 DSE 的框架。通过利用瓶颈模型提供的执行成本信息，我们的 DSE 能够识别瓶颈并对设计的低效性进行推理，从而在进一步的探索中采取缓解瓶颈的采集（acquisition）动作。我们描述了 DNN 加速器瓶颈模型的构建。我们还提出一个 API，用于表达领域特定的瓶颈模型并将其与 DSE 框架对接。我们的 DSE 的采集动作系统性地满足多功能负载或具有多样执行特性的多个负载在执行中出现的多个瓶颈。对近期计算机视觉与语言模型的评估表明，Explainable-DSE 大多探索到有效的候选，相比使用进化式或基于机器学习的优化的非可解释 DSE，在少 47× 的迭代次数下实现了延迟低 6× 的协同设计。它只需数分钟或数十次迭代，从而为运行时 DSE 创造了机会。

## 英文关键词

design space exploration ; bottleneck analysis ; hardware/software codesign ; deep learning accelerator ; DNN accelerator

## 中文关键词

设计空间探索；瓶颈分析；软硬件协同设计；深度学习加速器；DNN 加速器

[返回 Session 4A](index.md) · [ASPLOS 2024 主页](../index.md)