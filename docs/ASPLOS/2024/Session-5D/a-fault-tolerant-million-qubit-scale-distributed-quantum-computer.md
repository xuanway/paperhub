---
title: "A Fault-Tolerant Million Qubit-Scale Distributed Quantum Computer"
description: "ASPLOS 2024 · Session 5D · 容错的百万量子比特级分布式量子计算机"
tags:
  - "ASPLOS2024"
  - "Fault-tolerant quantum computing"
  - "Distributed quantum computing"
  - "Quantum error correction"
---

# A Fault-Tolerant Million Qubit-Scale Distributed Quantum Computer

**中文标题：** 容错的百万量子比特级分布式量子计算机

**所属 Session：** [Session 5D](index.md) · [ASPLOS 2024](../index.md)

**作者：** Junpyo Kim, Dongmoon Min, Jungmin Cho, Hyeonseong Jeong, Ilkwon Byun, Junhyuk Choi, Juwon Hong, Jangwoo Kim

**来源：** ASPLOS 2024 第 2 卷，pp. 1–19；[DOI](https://doi.org/10.1145/3620665.3640388)

## 英文摘要

A million qubit-scale quantum computer is essential to realize the quantum supremacy. Modern large-scale quantum computers integrate multiple quantum computers located in dilution refrigerators (DR) to overcome each DR’s unscaling cooling budget. However, a large-scale multi-DR quantum computer introduces its unique challenges (i.e., slow and erroneous inter-DR entanglement, increased qubit scale), and they make the baseline error handling mechanism ineffective by increasing the number of gate operations and the inter-DR communication latency to decode and correct errors. Without resolving these challenges, it is impossible to realize a fault-tolerant large-scale multi-DR quantum computer. In this paper, we propose a million qubit-scale distributed quantum computer which uses a novel error handling mechanism enabling fault-tolerant multi-DR quantum computing. First, we apply a low-overhead multi-DR error syndrome measurement (ESM) sequence to reduce both the number of gate operations and the error rate. Second, we apply a scalable multi-DR error decoding unit (EDU) architecture to maximize both the decoding speed and accuracy. Our multi-DR error handling SW-HW co-design improves the ESM latency, ESM errors, EDU latency, and EDU accuracy by 3.7 times, 2.4 times, 685 times, and 6.1 · 1010 times, respectively. With our scheme applied to assumed voltage-scaled CMOS and mature ERSFQ technologies, we successfully build a fault-tolerant million qubit-scale quantum computer.

## 中文摘要

百万量子比特级的量子计算机对于实现量子霸权至关重要。现代大规模量子计算机将位于多个稀释制冷机（DR）中的量子计算机集成在一起，以克服每个 DR 无法扩展的制冷预算。然而，大规模多 DR 量子计算机带来了其独有的挑战（即缓慢且易错的 DR 间纠缠、量子比特规模增加），这些挑战通过增加用于解码与纠正错误的门操作数量与 DR 间通信延迟，使基线错误处理机制失效。若不解决这些挑战，就不可能实现容错的大规模多 DR 量子计算机。本文提出一种百万量子比特级分布式量子计算机，它使用一种新颖的错误处理机制，使多 DR 量子计算具备容错能力。首先，我们采用低开销的多 DR 错误综合征测量（ESM）序列，以减少门操作数量与错误率。其次，我们采用可扩展的多 DR 错误解码单元（EDU）架构，以最大化解码速度与精度。我们的多 DR 错误处理软硬件协同设计分别将 ESM 延迟、ESM 错误、EDU 延迟与 EDU 精度改善了 3.7 倍、2.4 倍、685 倍与 6.1·10¹⁰ 倍。将我们的方案应用于假定的电压缩放 CMOS 与成熟的 ERSFQ 技术，我们成功构建了一台容错的百万量子比特级量子计算机。

## 英文关键词

Fault-tolerant quantum computing ; Distributed quantum computing ; Quantum error correction ; Cryogenic computing ; Single flux quantum (SFQ)

## 中文关键词

容错量子计算；分布式量子计算；量子纠错；低温计算；单磁通量子（SFQ）

[返回 Session 5D](index.md) · [ASPLOS 2024 主页](../index.md)