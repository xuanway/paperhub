---
title: "Alchemist: A Unified Accelerator Architecture for Cross-Scheme Fully Homomorphic Encryption"
description: "DAC 2024 · Hardware Security Primitives · Alchemist：面向跨方案全同态加密的统一加速器架构"
tags:
  - "DAC2024"
  - "Fully Homomorphic Encryption"
  - "Cross-scheme"
  - "Meta-OP"
---

# Alchemist: A Unified Accelerator Architecture for Cross-Scheme Fully Homomorphic Encryption

**中文标题：** Alchemist：面向跨方案全同态加密的统一加速器架构

**所属 Session：** [Hardware Security Primitives](index.md) · [DAC 2024](../index.md)

**作者：** Jianan Mu, Husheng Han, Shangyi Shi, Jing Ye, Zizhen Liu, Shengwen Liang, Meng Li, Mingzhe Zhang, Song Bian, Xing Hu, Huawei Li, Xiaowei Li, SKLP, ICT, CAS, IIE, CAS, Beihang

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a26；[DOI](https://doi.org/10.1145/3649329.3657331)

## 英文摘要

The use of cross-scheme fully homomorphic encryption (FHE) in privacy-preserving applications present to be a new challenge to hardware accelerator design. Existing accelerator architectures with customized polynomial-level operator abstraction fail to efficiently handle hybrid FHE schemes due to the mismatch between computational demands and available hardware resources under various parameter settings. In this work, we propose a new accelerator architecture that consists of a novel finer-grained low-level operator, i.e., Meta-OP, that not only mathematically supports a diverse range of polynomial operations, but is also hardware-friendly for accelerator design without complex topological logic. We then design a new slot-based data management scheme to efficiently handle the distinct memory access patterns over the Meta-OP. With a slotbased data management approach, Alchemist can accelerate both arithmetic and logic FHE workloads with high hardware utilization rates. In the experiment, we show that Alchemist is up to 24,829× faster than CPU. For arithmetic FHE, compared with the SOTA ASIC accelerators, Alchemist achieves a 29.4× performance per area improvement on average. For logic FHE, compared with the SOTA ASIC accelerators, Alchemist achieves a 7.0× overall speed up on average.

## 中文摘要

在隐私保护应用中使用跨方案全同态加密（FHE）给硬件加速器设计带来了新的挑战。现有采用定制多项式级算子抽象的加速器架构，由于在各种参数设置下计算需求与可用硬件资源之间不匹配，无法高效处理混合 FHE 方案。在本工作中，我们提出一种新的加速器架构，它包含一种新颖的更细粒度的底层算子，即 Meta-OP，不仅可在数学上支持多种多样的多项式运算，而且在加速器设计上硬件友好，无需复杂的拓扑逻辑。随后，我们设计了一种新的基于槽（slot）的数据管理方案，以高效处理 Meta-OP 上各不相同的内存访问模式。借助基于槽的数据管理方法，Alchemist 能够以高硬件利用率加速算术型与逻辑型 FHE 工作负载。在实验中，我们表明 Alchemist 比 CPU 快达 24,829×。对于算术型 FHE，与最先进的 ASIC 加速器相比，Alchemist 平均取得 29.4× 的面积归一化性能提升。对于逻辑型 FHE，与最先进的 ASIC 加速器相比，Alchemist 平均取得 7.0× 的整体加速。

## 英文关键词

Fully Homomorphic Encryption ; Cross-scheme ; Meta-OP ; Slot-based data management ; Accelerator architecture

## 中文关键词

全同态加密（FHE）；跨方案；Meta-OP 算子；基于槽（slot）的数据管理；加速器架构

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
