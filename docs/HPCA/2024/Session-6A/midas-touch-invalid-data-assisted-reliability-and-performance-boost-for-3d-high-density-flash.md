---
title: "Midas Touch: Invalid-Data Assisted Reliability and Performance Boost for 3D High-Density Flash"
description: "HPCA 2024 · SSD"
tags:
  - "HPCA2024"
  - "SSD"
---

# Midas Touch: Invalid-Data Assisted Reliability and Performance Boost for 3D High-Density Flash

**作者：** Qiao Li, Hongyang Dang, Zheng Wan, Congming Gao, Min Ye, Jie Zhang（Xiamen University）；Tei-Wei Kuo（City University of Hong Kong）；Chun Jason Xue（City University of Hong Kong）

**会议：** HPCA 2024，pp. 657–670；[DOI](https://doi.org/10.1109/HPCA57654.2024.00057)

---

## 中文标题

Midas Touch：借助无效数据提升三维高密度闪存的可靠性与性能

## 英文摘要

High-density 3D NAND flash like QLC (Quad-Level Cell) is prevailing in providing large capacities for data-intensive applications. Because of the structure limitation, a two-step programming with a specific sequence is adopted in 3D QLC flash, where data could become invalid between the two programming steps. This is called invalid programming, as the second-step programming is conducted on partially-invalid wordlines (WLs). By exploiting this phenomenon, this work proposes invalid-data assisted strategies for performance and reliability boosting of valid data in 3D QLC-based flash storage systems. We first propose a high-efficiency re-programming (RP) scheme to reprogram the valid data and a high-reliability not-programming (NP) scheme to program data on the partially-invalid WLs. An adaptive data allocation (ADA) strategy for data management between the SLC and QLC regions is further introduced to reduce the occurrence of invalid programming. The simulator-based experiments show the proposed RP scheme combined with ADA can reduce the execution time for programming by 13.51%, on average. Through real-device evaluations, we present that the NP scheme can reduce the bit error rate of NP-programmed data by 32.8% of the worst page type, thus improving overall reliability, which translates to 12% reduction in refreshing overheads and 30% lifetime extension, on average. Besides, the NP scheme with ADA averagely reduces energy consumption by 4.8%.

## 中文摘要

QLC（四层单元）等高密度三维 NAND 闪存在为数据密集型应用提供大容量方面占据主流。由于结构限制，三维 QLC 闪存采用带特定顺序的两步编程，而数据可能在两步编程之间变为无效。这被称为无效编程（invalid programming），因为第二步编程是在部分无效的字线（WL）上进行的。本工作利用这一现象，提出若干无效数据辅助策略，以提升基于三维 QLC 的闪存存储系统中有效数据的性能与可靠性。我们首先提出高效重编程（re-programming，RP）方案以重编程有效数据，以及高可靠性不编程（not-programming，NP）方案以在部分无效的字线上编程数据。本文进一步引入一种在 SLC 与 QLC 区域之间管理数据的自适应数据分配（ADA）策略，以减少无效编程的发生。基于模拟器的实验表明，所提 RP 方案配合 ADA 可将编程执行时间平均减少 13.51%。通过真实器件评估，我们表明 NP 方案在最差页类型上可将 NP 编程数据的误码率降低 32.8%，从而提升整体可靠性——这相当于平均减少 12% 的刷新开销并延长 30% 的寿命。此外，NP 方案配合 ADA 平均降低 4.8% 的能耗。

## 英文关键词

3D QLC flash; invalid programming; reliability enhancement

## 中文关键词

三维 QLC 闪存；无效编程；可靠性增强

[返回 Session 6A](index.md) · [HPCA 2024 主页](../index.md)
