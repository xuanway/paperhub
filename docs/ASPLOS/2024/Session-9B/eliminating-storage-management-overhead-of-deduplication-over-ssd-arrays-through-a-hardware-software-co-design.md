---
title: "Eliminating Storage Management Overhead of Deduplication over SSD Arrays Through a Hardware/Software Co-Design"
description: "ASPLOS 2024 · Session 9B · 通过软硬件协同设计消除 SSD 阵列上去重的存储管理开销"
tags:
  - "ASPLOS2024"
  - "SSD Array"
  - "Hardware/Software Co-design"
  - "Deduplication"
---

# Eliminating Storage Management Overhead of Deduplication over SSD Arrays Through a Hardware/Software Co-Design

**中文标题：** 通过软硬件协同设计消除 SSD 阵列上去重的存储管理开销

**所属 Session：** [Session 9B](index.md) · [ASPLOS 2024](../index.md)

**作者：** Yuhong Wen, Xiaogang Zhao, You Zhou, Tong Zhang, Shangjun Yang, Changsheng Xie, Fei Wu

**来源：** ASPLOS 2024 第 2 卷，pp. 320–335；[DOI](https://doi.org/10.1145/3620665.3640368)

## 英文摘要

This paper presents a hardware/software co-design solution to efficiently implement block-layer deduplication over SSD arrays. By introducing complex and varying dependency over the entire storage space, deduplication is infamously subject to high storage management overheads in terms of CPU/memory resource usage and I/O performance degradation. To fundamentally address this problem, one intuitive idea is to offload deduplication storage management from host into SSDs, which is motivated by the redundant dual address mapping in host-side deduplication layer and intra-SSD flash translation layer (FTL). The practical implementation of this idea is nevertheless challenging because of the array-wide deduplication vs. per-SSD FTL management scope mismatch. Aiming to tackle this challenge, this paper presents a solution, called ARM-Dedup, that makes SSD FTL deduplication-oriented and array-aware and accordingly re-architects deduplication software to achieve lightweight and high-performance deduplication over an SSD array. We implemented an ARM-Dedup prototype based on the Linux Dmdedup engine and mdraid software RAID over FEMU SSD emulators. Experimental results show that ARM-Dedup has good scalability and can improve system performance significantly, such as by up to 272% and 127% higher IOPS in synthetic and real-world workloads, respectively.

## 中文摘要

本文提出一种软硬件协同设计解决方案，以在 SSD 阵列上高效实现块层去重。由于在整个存储空间上引入了复杂且多变的依赖关系，去重因高存储管理开销（就 CPU/内存资源使用和 I/O 性能下降而言）而广受诟病。为从根本上解决这一问题，一个直观的想法是将去重的存储管理从主机卸载到 SSD 中，其动机来自主机侧去重层与 SSD 内闪存转换层（FTL）中冗余的双重地址映射。然而，该想法的实际实现具有挑战性，因为阵列范围的去重与每块 SSD 的 FTL 管理之间存在作用域不匹配。为应对这一挑战，本文提出一种称为 ARM-Dedup 的解决方案，它使 SSD FTL 面向去重并具备阵列感知能力，并据此重新架构去重软件，以在 SSD 阵列上实现轻量且高性能的去重。我们基于 Linux Dmdedup 引擎和 mdraid 软件 RAID，在 FEMU SSD 模拟器上实现了 ARM-Dedup 原型。实验结果表明，ARM-Dedup 具有良好的可扩展性，并能显著提升系统性能，例如在合成和真实工作负载下分别获得最高 272% 和 127% 的 IOPS 提升。

## 英文关键词

SSD Array ; Hardware/Software Co-design ; Deduplication ; Storage Systems

## 中文关键词

SSD 阵列；软硬件协同设计；去重；存储系统

[返回 Session 9B](index.md) · [ASPLOS 2024 主页](../index.md)