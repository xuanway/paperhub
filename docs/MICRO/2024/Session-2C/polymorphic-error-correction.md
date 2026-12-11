---
title: "Polymorphic Error Correction"
description: "MICRO 2024 · Session 2C · 多态纠错：基于冗余多态性的内存纠错方案"
tags:
  - "MICRO2024"
  - "Memory Error Correction"
  - "Security"
  - "Reliability"
---

# Polymorphic Error Correction

**中文标题：** 多态纠错：基于冗余多态性的内存纠错方案

**所属 Session：** [Session 2C](index.md) · [MICRO 2024](../index.md)

**作者：** Evgeny Manzhosov, Simha Sethumadhavan

**来源：** MICRO 2024，pp. 246–262；[DOI](https://doi.org/10.1109/MICRO61859.2024.00027)

## 英文摘要

In this paper, we propose a new memory error correction scheme, Polymorphic ECC, based on a novel idea of redundancy polymorphism for error correction. With redundancy polymorphism, we can use the check bits, i.e., parity bits in traditional ECC, to correct errors from different fault models. For example, the error correction procedure will use the same redundancy value for single-bit errors, double-bit errors, Chip-Kill, and others. As a result, Polymorphic ECC corrects more errors than traditional codes, which typically target a single fault model or require multiple redundancies for multi-fault model support, leading to higher storage overheads. Our construction is very compact, allowing us to embed an inlined cryptographic message authentication code (MAC) with each cacheline, ensuring data integrity and near 100% error detection without needing any extra storage. The MAC, further permits iterative correction among the many supported fault models. In the paper, we show that the novel combination of redundancy polymorphism with iterative correction, corrects errors due to fault models not covered by traditional codes and guarantees data integrity with up to 60-bit MACs while using 64-byte cachelines and standard 40-bit DDR5 memory channels.

## 中文摘要

本文提出一种新的内存纠错方案——多态 ECC（Polymorphic ECC），其基础是用于纠错的冗余多态性（redundancy polymorphism）这一新思想。借助冗余多态性，我们可以使用校验位（即传统 ECC 中的奇偶校验位）来纠正来自不同故障模型的错误。例如，纠错过程对单比特错误、双比特错误、Chip-Kill 等都将使用同一冗余值。因此，多态 ECC 比传统编码能纠正更多错误——传统编码通常只针对单一故障模型，或为支持多故障模型而需要多份冗余，导致存储开销更高。我们的构造非常紧凑，可将内联的密码学消息认证码（MAC）嵌入每个缓存行，无需任何额外存储即可保证数据完整性并实现接近 100% 的错误检测。该 MAC 还支持在众多受支持的故障模型之间进行迭代纠错。文中表明，冗余多态性与迭代纠错的新颖组合能够纠正传统编码未覆盖的故障模型所致的错误，并在使用 64 字节缓存行与标准 40 比特 DDR5 内存通道的条件下，借助至多 60 比特的 MAC 保证数据完整性。

## 英文关键词

Memory Error Correction; Security; Reliability; Polymorphism

## 中文关键词

内存纠错；安全性；可靠性；多态性

## 代码与研究制品

- 研究制品归档：[https://doi.org/10.5281/zenodo.13786095](https://doi.org/10.5281/zenodo.13786095)（含 ECC 误纠剖析器、缓存仿真与多态 ECC 的 Verilog 实现，Docker 打包，Apache 2.0 许可）

以上入口来自论文正文或 Artifact 附录。

[返回 Session 2C](index.md) · [MICRO 2024 主页](../index.md)
