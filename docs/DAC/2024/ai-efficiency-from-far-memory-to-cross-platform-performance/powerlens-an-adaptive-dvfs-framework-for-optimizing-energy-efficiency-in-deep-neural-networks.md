---
title: "PowerLens: An Adaptive DVFS Framework for Optimizing Energy Efficiency in Deep Neural Networks"
description: "DAC 2024 · AI Efficiency From Far Memory to Cross-Platform Performance · PowerLens：面向深度神经网络能效优化的自适应 DVFS 框架"
tags:
  - "DAC2024"
  - "DNNs"
  - "energy efficiency"
  - "adaptive DVFS"
---

# PowerLens: An Adaptive DVFS Framework for Optimizing Energy Efficiency in Deep Neural Networks

**中文标题：** PowerLens：面向深度神经网络能效优化的自适应 DVFS 框架

**所属 Session：** [AI Efficiency From Far Memory to Cross-Platform Performance](index.md) · [DAC 2024](../index.md)

**作者：** Jiawei Geng, Zongwei Zhu, Weihong Liu, Xuehai Zhou, Boyu Li

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a228；[DOI](https://doi.org/10.1145/3649329.3655956)

## 英文摘要

To address the power management challenges in deep neural networks (DNNs), dynamic voltage and frequency scaling (DVFS) technology is garnering attention for its ability to enhance energy efficiency without modifying the structure of DNNs. However, current DVFS methods, which depend on historical information such as processor utilization and task computational load, face issues like frequency ping-pong, response lag, and poor generalizability. Therefore, this paper introduces PowerLens, an adaptive DVFS framework. Initially, we develop a power-sensitive feature extraction method for DNNs and identify critical power blocks through clustering based on power behavior similarity, thereby achieving adaptive DVFS instrumentation point settings. Then, the framework adaptively presets the target frequency for each power block through a decision model. Finally, through a refined training and deployment process, we ensure the framework's effective adaptability across different platforms. Experimental results confirm the effectiveness of the framework in energy efficiency optimization.

## 中文摘要

为应对深度神经网络（DNN）中的功耗管理挑战，动态电压频率调节（DVFS）技术因其能够在不修改 DNN 结构的前提下提升能效而受到关注。然而，当前依赖处理器利用率和任务计算量等历史信息的 DVFS 方法存在频率乒乓、响应滞后和泛化性差等问题。因此，本文提出 PowerLens，一个自适应 DVFS 框架。首先，我们为 DNN 开发了一种功耗敏感的特征提取方法，并基于功耗行为相似性进行聚类以识别关键功耗块（power block），从而实现自适应的 DVFS 插桩点设置。随后，该框架通过一个决策模型为每个功耗块自适应地预设目标频率。最后，通过精细的训练与部署流程，我们确保该框架在不同平台上的有效适应性。实验结果证实了该框架在能效优化方面的有效性。

## 英文关键词

DNNs ; energy efficiency ; adaptive DVFS ; power characterization ; power block clustering

## 中文关键词

深度神经网络；能效；自适应 DVFS；功耗刻画；功耗块聚类

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
