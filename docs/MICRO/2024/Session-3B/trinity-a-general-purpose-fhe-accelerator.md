---
title: "Trinity: A General Purpose FHE Accelerator"
description: "MICRO 2024 · Session 3B · Trinity：通用全同态加密加速器"
tags:
  - "MICRO2024"
  - "Fully Homomorphic Encryption"
  - "CKKS"
  - "TFHE"
---

# Trinity: A General Purpose FHE Accelerator

**中文标题：** Trinity：通用全同态加密加速器

**所属 Session：** [Session 3B](index.md) · [MICRO 2024](../index.md)

**作者：** Xianglong Deng, Shengyu Fan, Zhicheng Hu, Zhuoyu Tian, Zihao Yang, Jiangrui Yu, Dingyuan Cao, Dan Meng, Rui Hou, Meng Li, Qian Lou, Mingzhe Zhang

**来源：** MICRO 2024，pp. 338–351；[DOI](https://doi.org/10.1109/MICRO61859.2024.00033)

## 英文摘要

Fully Homomorphic Encryption (FHE) is crucial for privacy-preserving computing, which allows direct computation on encrypted data. While various FHE schemes have been proposed, none of them efficiently support both arithmetic FHE and logic FHE simultaneously. To address this issue, researchers explore the combination of different FHE schemes within a single application and propose algorithms for the conversion between them. Unfortunately, all prior ASIC-based FHE accelerators are designed to support a single FHE scheme, and none of them supports the acceleration for FHE scheme conversion. This necessitates FHE acceleration systems to integrate multiple accelerators for different schemes, leading to increased system complexity and hindering performance enhancement. In this paper, we present the first multi-modal FHE accelerator based on a unified architecture, which efficiently supports CKKS, TFHE, and their conversion scheme within a single accelerator. To achieve this goal, we first analyze the theoretical foundations of the aforementioned schemes and highlight their composition from a finite number of arithmetic kernels. Then, we investigate the challenges for efficiently supporting these kernels within a unified architecture, which include 1) concurrent support for NTT and FFT, 2) maintaining high hardware utilization across various polynomial lengths, and 3) ensuring consistent performance across diverse arithmetic kernels. To tackle these challenges, we propose a novel FHE accelerator named Trinity, which incorporates algorithm optimizations, hardware component reuse, and dynamic workload scheduling to enhance the acceleration of CKKS, TFHE, and their conversion scheme. By adaptive select the proper allocation of components for NTT and MAC, Trinity maintains high utilization across NTTs with various polynomial lengths and imbalanced arithmetic workloads. The experiment results show that, for the pure CKKS and TFHE workloads, the performance of our Trinity outperforms the state-of-the-art accelerator for CKKS (SHARP) and TFHE (Morphling) by 1.49× and 4.23×, respectively. Moreover, Trinity achieves 919.3× performance improvement for the FHE-conversion scheme over the CPU-based implementation. Notably, despite the performance improvement, the hardware overhead of Trinity is only 85% of the summed circuit areas of SHARP and Morphling.

## 中文摘要

全同态加密（FHE）对隐私保护计算至关重要，它允许直接在加密数据上进行计算。尽管已提出多种 FHE 方案，但没有一种能够同时高效支持算术型 FHE 与逻辑型 FHE。为解决该问题，研究者探索在单一应用中组合不同 FHE 方案，并提出方案之间的转换算法。遗憾的是，此前所有基于 ASIC 的 FHE 加速器都只支持单一 FHE 方案，且均不支持 FHE 方案转换的加速；这迫使 FHE 加速系统需为不同方案集成多个加速器，导致系统复杂度上升并阻碍性能提升。本文提出首个基于统一架构的多模态 FHE 加速器，可在单一加速器内高效支持 CKKS、TFHE 及其转换方案。为达此目标，我们首先分析上述方案的理论基础，凸显它们由有限数量的算术内核构成；随后研究在统一架构中高效支持这些内核所面临的挑战，包括：1）同时支持 NTT 与 FFT；2）在多种多项式长度下保持高硬件利用率；3）在多样算术内核间保持一致的性能。为应对这些挑战，我们提出名为 Trinity 的新颖 FHE 加速器，融合算法优化、硬件组件复用与动态工作负载调度，以增强 CKKS、TFHE 及其转换方案的加速效果。通过自适应地为 NTT 与 MAC 选择合适的组件配置，Trinity 在各种多项式长度的 NTT 与非均衡算术工作负载下均保持高利用率。实验结果表明，在纯 CKKS 与 TFHE 工作负载下，Trinity 的性能分别比面向 CKKS（SHARP）与 TFHE（Morphling）的最先进加速器优 1.49× 与 4.23×。此外，Trinity 对 FHE 转换方案相比基于 CPU 的实现取得 919.3× 的性能提升。值得注意的是，尽管性能有所提升，Trinity 的硬件开销仅为 SHARP 与 Morphling 电路面积之和的 85%。

## 英文关键词

CKKS; TFHE; Scheme Conversion; ASIC; FHE

## 中文关键词

CKKS；TFHE；方案转换；ASIC；全同态加密

[返回 Session 3B](index.md) · [MICRO 2024 主页](../index.md)
