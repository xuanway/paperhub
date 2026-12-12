---
title: "AdaptiveFL: Adaptive Heterogeneous Federated Learning for Resource-Constrained AIoT Systems"
description: "DAC 2024 · Optimizing Both Directions: Better AI Algorithm for Systems and Better Systems for AI · AdaptiveFL：面向资源受限 AIoT 系统的自适应异构联邦学习"
tags:
  - "DAC2024"
  - "federated learning"
  - "heterogeneous AIoT devices"
  - "width-wise model pruning"
---

# AdaptiveFL: Adaptive Heterogeneous Federated Learning for Resource-Constrained AIoT Systems

**中文标题：** AdaptiveFL：面向资源受限 AIoT 系统的自适应异构联邦学习

**所属 Session：** [Optimizing Both Directions: Better AI Algorithm for Systems and Better Systems for AI](index.md) · [DAC 2024](../index.md)

**作者：** Chentao Jia, Ming Hu, Zekai Chen, Yanxin Yang, Xiaofei Xie, Yang Liu, Mingsong Chen

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a84；[DOI](https://doi.org/10.1145/3649329.3655917)

## 英文摘要

Although Federated Learning (FL) is promising to enable collaborative learning among Artificial Intelligence of Things (AIoT) devices, it suffers from the problem of low classification performance due to various heterogeneity factors (e.g., computing capacity, memory size) of devices and uncertain operating environments. To address these issues, this paper introduces an effective FL approach named AdaptiveFL based on a novel fine-grained width-wise model pruning mechanism, which can generate various heterogeneous local models for heterogeneous AIoT devices. By using our proposed reinforcement learning-based device selection strategy, AdaptiveFL can adaptively dispatch suitable heterogeneous models to corresponding AIoT devices based on their available resources for local training. Experimental results show that, compared to state-ofthe-art methods, AdaptiveFL can achieve up to 8.94% inference improvements for both IID and non-IID scenarios.

## 中文摘要

尽管联邦学习（Federated Learning，FL）有望在人工智能物联网（AIoT）设备之间实现协同学习，但由于设备在算力、内存大小等方面存在多种异构性因素，且运行环境不确定，其分类性能较低。为解决这些问题，本文基于一种新颖的细粒度宽度方向模型剪枝机制，提出一种名为 AdaptiveFL 的有效 FL 方法，可为异构 AIoT 设备生成多种异构本地模型。借助我们提出的基于强化学习的设备选择策略，AdaptiveFL 能够根据各 AIoT 设备的可用资源，自适应地分派合适的异构模型用于本地训练。实验结果表明，与最先进的方法相比，AdaptiveFL 在独立同分布（IID）与非独立同分布（non-IID）两种场景下均可实现高达 8.94% 的推理性能提升。

## 英文关键词

federated learning ; heterogeneous AIoT devices ; width-wise model pruning ; reinforcement learning device selection ; non-IID scenarios

## 中文关键词

联邦学习；异构 AIoT 设备；宽度方向模型剪枝；强化学习设备选择；非独立同分布场景

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
