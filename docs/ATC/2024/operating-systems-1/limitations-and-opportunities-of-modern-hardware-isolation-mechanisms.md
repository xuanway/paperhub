---
title: "Limitations and Opportunities of Modern Hardware Isolation Mechanisms"
description: "ATC 2024 · Operating Systems 1 · 现代硬件隔离机制的局限与机遇"
tags:
  - "ATC2024"
  - "hardware isolation"
  - "memory protection keys (MPK)"
  - "pointer authentication (PAC)"
---

# Limitations and Opportunities of Modern Hardware Isolation Mechanisms

**中文标题：** 现代硬件隔离机制的局限与机遇

**所属 Session：** [Operating Systems 1](index.md) · [ATC 2024](../index.md)

**作者：** Xiangdong Chen, Zhaofeng Li, Tirth Jain, Maya Labs, Vikram Narayanan, Anton Burtsev

**来源：** ATC 2024，pp. 349–368；[官方页面](https://www.usenix.org/conference/atc24/presentation/chen-xiangdong)

## 英文摘要

A surge in the number, complexity, and automation of targeted security attacks has triggered a wave of interest in hardware support for isolation. Intel memory protection keys (MPK), ARM pointer authentication (PAC), ARM memory tagging extensions (MTE), and ARM Morello capabilities are just a few hardware mechanisms aimed at supporting lowoverhead isolation in recent CPUs. These new mechanisms aim to bring practical isolation to a broad range of systems, e.g., browser plugins, device drivers and kernel extensions, user-defined database and network functions, serverless cloud platforms, and many more. However, as these technologies are still nascent, their advantages and limitations are yet unclear. In this work, we do an in-depth look at modern hardware isolation mechanisms with the goal of understanding their suitability for the isolation of subsystems with the tightest performance budgets. Our analysis shows that while a huge step forward, the isolation mechanisms in commodity CPUs are still lacking implementation of several design principles critical for supporting low-overhead enforcement of isolation boundaries, zero-copy exchange of data, and secure revocation of access permissions.

## 中文摘要

针对目标系统的安全攻击在数量、复杂度和自动化程度上的激增，引发了对硬件隔离支持的广泛兴趣。Intel 内存保护键（MPK）、ARM 指针认证（PAC）、ARM 内存标记扩展（MTE）以及 ARM Morello 能力（capabilities）只是近期 CPU 中旨在支持低开销隔离的少数几项硬件机制。这些新机制旨在把实用化的隔离带入广泛的系统，例如浏览器插件、设备驱动与内核扩展、用户自定义的数据库与网络功能、无服务器云平台等等。然而，由于这些技术仍处于早期阶段，其优势与局限尚不清晰。本工作深入考察现代硬件隔离机制，目标是理解它们是否适合隔离那些性能预算最紧的子系统。我们的分析表明，尽管这些机制是巨大的进步，商品化 CPU 中的隔离机制仍缺少若干关键设计原则的实现，而这些原则对于支持低开销的隔离边界强制、数据的零拷贝交换以及访问权限的安全撤销至关重要。

## 英文关键词

hardware isolation ; memory protection keys (MPK) ; pointer authentication (PAC) ; memory tagging extensions (MTE) ; Morello capabilities

## 中文关键词

硬件隔离；内存保护键（MPK）；指针认证（PAC）；内存标记扩展（MTE）；Morello 能力

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
