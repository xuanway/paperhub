---
title: "Crop: An Analytical Cost Model for Cross-Platform Performance Prediction of Tensor Programs"
description: "DAC 2024 · AI Efficiency From Far Memory to Cross-Platform Performance · Crop：面向张量程序跨平台性能预测的解析代价模型"
tags:
  - "DAC2024"
  - "analytical cost model"
  - "cross-platform prediction"
  - "tensor programs"
---

# Crop: An Analytical Cost Model for Cross-Platform Performance Prediction of Tensor Programs

**中文标题：** Crop：面向张量程序跨平台性能预测的解析代价模型

**所属 Session：** [AI Efficiency From Far Memory to Cross-Platform Performance](index.md) · [DAC 2024](../index.md)

**作者：** Xinyu Sun, Yu Zhang, Shuo Liu, Yi Zhai

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a288；[DOI](https://doi.org/10.1145/3649329.3658249)

## 英文摘要

Learn-based cost models used for tensor compiler auto-tuning often suffer from poor performance when trained on one hardware platform and applied to another. This issue necessitates collecting performance data for each potential platform during model deployment, incurring significant overhead. We propose Crop, a comprehensive and universal analytical cost model designed for cross-platform performance prediction of tensor programs. Crop decouples program features and hardware features. It gathers hardware-independent program features on one platform and predicts their performance based on parametric hardware features for a given platform. Crop achieves comparable levels of prediction accuracy to that of a learn-based cost model while ensuring portability.

## 中文摘要

用于张量编译器自动调优的基于学习的代价模型，常在一个硬件平台上训练后应用于另一平台时性能不佳。这一问题要求在模型部署期间为每个潜在平台收集性能数据，从而带来显著开销。我们提出 Crop，一种为张量程序跨平台性能预测而设计的全面且通用的解析代价模型。Crop 将程序特征与硬件特征解耦。它在一个平台上收集与硬件无关的程序特征，并基于给定平台的参数化硬件特征预测其性能。Crop 在确保可移植性的同时，达到了与基于学习的代价模型相当的预测精度水平。

## 英文关键词

analytical cost model ; cross-platform prediction ; tensor programs ; auto-tuning ; hardware features

## 中文关键词

解析代价模型；跨平台预测；张量程序；自动调优；硬件特征

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
