---
title: "HiLight: A Comprehensive Framework for High-Performance and Lightweight Scalability in Surface Code Communication"
description: "DAC 2024 · Fix Quantum Errors to Win BQSKits · HiLight：面向表面码通信中高性能与轻量级可扩展性的综合框架"
tags:
  - "DAC2024"
  - "Double-Defect Surface Code (SC)"
  - "Fault-Tolerant"
  - "Qubit Mapping"
---

# HiLight: A Comprehensive Framework for High-Performance and Lightweight Scalability in Surface Code Communication

**中文标题：** HiLight：面向表面码通信中高性能与轻量级可扩展性的综合框架

**所属 Session：** [Fix Quantum Errors to Win BQSKits](index.md) · [DAC 2024](../index.md)

**作者：** Sunghye Park, Dohun Kim, Seokhyeong Kang

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a15；[DOI](https://doi.org/10.1145/3649329.3655980)

## 英文摘要

In pursuing fault-tolerant quantum computing (FTQC), the surface code (SC) serves as a key quantum error correction protocol. The double-defect mode of the SC enables long-range two-qubit communication via braiding. However, intersecting braiding paths create communication bottlenecks, leading to increased circuit latency. In this paper, we introduce HiLight, an optimization framework designed for enhancing SC communication. HiLight integrates qubit-mapping strategies with program- and hardware-level optimizations, providing high-performance and lightweight scalable solutions. Featuring SWAP-less initial placement, HiLight utilizes qubit-proximity and pattern matching to minimize path congestion. In routing, HiLight maximizes gate parallelism and speeds up path selection through fast gate-ordering and braiding path-finding. The combined optimizations improve latency and resource utilization. Compared with the state-of-the-art approach, HiLight achieves a remarkable reduction in latency and runtime by 43.5% and 91.9%, respectively, signifying its potential to advance the FTQC era.

## 中文摘要

在追求容错量子计算（FTQC）的过程中，表面码（SC）是一种关键的量子纠错协议。SC 的双缺陷模式通过编织（braiding）实现长距离的两量子比特通信。然而，相互交叉的编织路径会造成通信瓶颈，导致电路延迟增加。本文引入 HiLight，一个旨在增强 SC 通信的优化框架。HiLight 将量子比特映射策略与程序级和硬件级优化相结合，提供高性能、轻量级的可扩展解决方案。HiLight 具备无 SWAP 的初始布局特性，利用量子比特邻近性和模式匹配来最小化路径拥塞。在路由方面，HiLight 通过快速门排序和编织路径查找，最大化门并行性并加速路径选择。这些组合优化改善了延迟和资源利用率。与当前最优方法相比，HiLight 在延迟和运行时间上分别实现了 43.5% 和 91.9% 的显著降低，表明其推进 FTQC 时代的潜力。

## 英文关键词

Double-Defect Surface Code (SC) ; Fault-Tolerant ; Qubit Mapping ; braiding path routing ; SWAP-less placement

## 中文关键词

双缺陷表面码（SC）；容错；量子比特映射；编织路径路由；无 SWAP 布局

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
