---
title: "Proteus: A High-Throughput Inference-Serving System with Accuracy Scaling"
description: "ASPLOS 2024 · Session 2D · Proteus：具备精度伸缩的高吞吐推理服务系统"
tags:
  - "ASPLOS2024"
  - "Inference serving"
  - "model serving"
  - "machine learning"
---

# Proteus: A High-Throughput Inference-Serving System with Accuracy Scaling

**中文标题：** Proteus：具备精度伸缩的高吞吐推理服务系统

**所属 Session：** [Session 2D](index.md) · [ASPLOS 2024](../index.md)

**作者：** Sohaib Ahmad, Hui Guan, Brian D. Friedman, Thomas Williams, Ramesh K. Sitaraman, Thomas Woo

**来源：** ASPLOS 2024 第 1 卷，pp. 318–334；[DOI](https://doi.org/10.1145/3617232.3624849)

## 英文摘要

Existing machine learning inference-serving systems largely rely on hardware scaling by adding more devices or using more powerful accelerators to handle increasing query demands. However, hardware scaling might not be feasible for fixed-size edge clusters or private clouds due to their limited hardware resources. A viable alternate solution is accuracy scaling, which adapts the accuracy of ML models instead of hardware resources to handle varying query demands. This work studies the design of a high-throughput inference-serving system with accuracy scaling that can meet throughput requirements while maximizing accuracy. To achieve the goal, this work proposes to identify the right amount of accuracy scaling by jointly optimizing three sub-problems: how to select model variants, how to place them on heterogeneous devices, and how to assign query workloads to each device. It also proposes a new adaptive batching algorithm to handle variations in query arrival times and minimize SLO violations. Based on the proposed techniques, we build an inference-serving system called Proteus and empirically evaluate it on real-world and synthetic traces. We show that Proteus reduces accuracy drop by up to 3× and latency timeouts by 2-10× with respect to baseline schemes, while meeting throughput requirements.

## 中文摘要

现有的机器学习推理服务系统大多依赖硬件伸缩，即增加更多设备或使用更强大的加速器来应对不断增长的查询需求。然而，对于规模固定的边缘集群或私有云而言，由于硬件资源有限，硬件伸缩可能并不可行。一种可行的替代方案是精度伸缩（accuracy scaling），它调整 ML 模型的精度而不是硬件资源，以应对不断变化的查询需求。本工作研究了一种具备精度伸缩的高吞吐推理服务系统的设计，该系统能够在最大化精度的同时满足吞吐需求。为实现该目标，本工作提出通过联合优化三个子问题来确定合适的精度伸缩程度：如何选择模型变体、如何将它们放置到异构设备上，以及如何为每台设备分配查询负载。本工作还提出了一种新的自适应批处理算法，以应对查询到达时间的变化并最小化 SLO 违规。基于所提出的技术，我们构建了一个名为 Proteus 的推理服务系统，并在真实与合成的踪迹上对其进行了实证评估。我们表明，在满足吞吐需求的同时，Proteus 相对基线方案将精度下降最多减少 3×，将时延超时减少 2-10×。

## 英文关键词

Inference serving ; model serving ; machine learning ; autoscaling

## 中文关键词

推理服务；模型服务；机器学习；自动伸缩

[返回 Session 2D](index.md) · [ASPLOS 2024 主页](../index.md)