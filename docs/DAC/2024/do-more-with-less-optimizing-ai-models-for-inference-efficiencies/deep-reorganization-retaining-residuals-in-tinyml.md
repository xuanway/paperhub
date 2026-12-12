---
title: "Deep Reorganization: Retaining Residuals in TinyML"
description: "DAC 2024 · Do-More-with-Less: Optimizing AI Models for Inference Efficiencies · 深度重组：在 TinyML 中保留残差连接"
tags:
  - "DAC2024"
  - "TinyML"
  - "deep neural networks"
  - "peak memory"
---

# Deep Reorganization: Retaining Residuals in TinyML

**中文标题：** 深度重组：在 TinyML 中保留残差连接

**所属 Session：** [Do-More-with-Less: Optimizing AI Models for Inference Efficiencies](index.md) · [DAC 2024](../index.md)

**作者：** Hashan Mendis, Chih-Kai Kang, Chun-Han Lin, Ming-Syan Chen, Pi-Cheng Hsiu

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a25；[DOI](https://doi.org/10.1145/3649329.3656219)

## 英文摘要

Designing intelligent, tiny devices with limited memory is immensely challenging, exacerbated by the additional memory requirement of residual connections in deep neural networks. In contrast to existing approaches that eliminate residuals to reduce peak memory usage at the cost of significant accuracy degradation, this paper presents DERO, which reorganizes residual connections by leveraging insights into the types and interdependencies of operations across residual connections. Evaluations were conducted across diverse model architectures designed for common computer vision applications. DERO consistently achieves peak memory usage comparable to plain-style models without residuals, while closely matching the accuracy of the original models with residuals.

## 中文摘要

设计内存有限的智能微型设备极具挑战性，而深度神经网络中残差连接的额外内存需求使这一问题进一步加剧。与现有以显著精度下降为代价、通过消除残差来降低峰值内存占用的方法不同，本文提出 DERO，它利用对跨残差连接的操作类型及其相互依赖关系的洞见来重组残差连接。评估在面向常见计算机视觉应用的多种模型架构上开展。DERO 始终能够达到与不含残差的普通式模型相当的峰值内存占用，同时其精度与含残差的原始模型十分接近。

## 英文关键词

TinyML ; deep neural networks ; peak memory ; residual connections ; memory-constrained devices

## 中文关键词

TinyML；深度神经网络；峰值内存；残差连接；内存受限设备

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
