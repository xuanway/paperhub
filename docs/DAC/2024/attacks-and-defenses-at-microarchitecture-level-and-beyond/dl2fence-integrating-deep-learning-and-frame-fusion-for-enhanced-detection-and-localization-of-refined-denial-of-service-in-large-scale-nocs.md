---
title: "DL2Fence: Integrating Deep Learning and Frame Fusion for Enhanced Detection and Localization of Refined Denial-of-Service in Large-Scale NoCs"
description: "DAC 2024 · Attacks and Defenses at Microarchitecture Level and Beyond · DL2Fence：融合深度学习与帧融合，增强大规模 NoC 中精细化拒绝服务攻击的检测与定位"
tags:
  - "DAC2024"
  - "Hardware Security"
  - "DoS"
  - "NoC"
---

# DL2Fence: Integrating Deep Learning and Frame Fusion for Enhanced Detection and Localization of Refined Denial-of-Service in Large-Scale NoCs

**中文标题：** DL2Fence：融合深度学习与帧融合，增强大规模 NoC 中精细化拒绝服务攻击的检测与定位

**所属 Session：** [Attacks and Defenses at Microarchitecture Level and Beyond](index.md) · [DAC 2024](../index.md)

**作者：** Haoyu Wang, Basel Halak, Jianjie Ren, Ahmad Atamli

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a98；[DOI](https://doi.org/10.1145/3649329.3655921)

## 英文摘要

This study introduces a refined Flooding Injection Rate-adjustable Denial-of-Service (DoS) model for Network-on-Chips (NoCs) and more importantly presents DL2Fence, a novel framework utilizing Deep Learning (DL) and Frame Fusion (2F) for DoS detection and localization. Two Convolutional Neural Networks models for classification and segmentation were developed to detect and localize DoS respectively. It achieves detection and localization accuracies of 95.8% and 91.7%, and precision rates of 98.5% and 99.3% in a 16x16 mesh NoC. The framework's hardware overhead notably decreases by 76.3% when scaling from 8x8 to 16x16 NoCs, and it requires 42.4% less hardware compared to state-of-the-arts. This advancement demonstrates DL2Fence's effectiveness in balancing outstanding detection performance in large-scale NoCs with extremely low hardware overhead.

## 中文摘要

本研究针对片上网络（Network-on-Chips，NoCs）提出一种精细化的、注入率可调的洪泛式拒绝服务（Denial-of-Service，DoS）模型，更重要的是提出了 DL2Fence，一个利用深度学习（Deep Learning，DL）与帧融合（Frame Fusion，2F）进行 DoS 检测与定位的新颖框架。研究开发了两个分别用于分类与分割的卷积神经网络模型，以分别检测和定位 DoS。在 16x16 网格 NoC 中，它取得了 95.8% 与 91.7% 的检测与定位精度，以及 98.5% 与 99.3% 的精确率。当从 8x8 扩展到 16x16 NoC 时，该框架的硬件开销显著下降 76.3%，并且相较最先进方案所需硬件减少 42.4%。这一进展表明 DL2Fence 在平衡大规模 NoC 中出色的检测性能与极低硬件开销方面是有效的。

## 英文关键词

Hardware Security ; DoS ; NoC ; MPSoC ; Deep Learning

## 中文关键词

硬件安全；拒绝服务攻击；片上网络；多处理器片上系统；深度学习

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
