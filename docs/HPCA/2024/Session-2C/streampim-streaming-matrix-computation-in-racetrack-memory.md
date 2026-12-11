---
title: "StreamPIM: Streaming Matrix Computation in Racetrack Memory"
description: "HPCA 2024 · Near Memory Processing"
tags:
  - "HPCA2024"
  - "Near Memory Processing"
---

# StreamPIM: Streaming Matrix Computation in Racetrack Memory

**作者：** Yuda An, Yunxiao Tang, Shushu Yi, Li Peng, Xiurui Pan, Guangyu Sun, Zhaochu Luo, Qiao Li, Jie Zhang（Peking University 等）

**会议：** HPCA 2024，pp. 297–311；[DOI](https://doi.org/10.1109/HPCA57654.2024.00031)

---

## 中文标题

StreamPIM：赛道存储器中的流式矩阵计算

## 英文摘要

Racetrack memory (RM) techniques have become promising solutions to resolve the memory wall issue as they increase memory density, reduce energy consumption and are capable of building processing-in-memory (PIM) architectures. RM can place arithmetic logic units in or near its memory arrays to process tasks offloaded by the host. While there already exist multiple studies of processing in RM, these solutions, unfortunately, suffer from data transfer overheads imposed by the loose coupling of the memory core and the computation units. To address this issue, we propose StreamPIM, a new processing-in-RM architecture, which tightly couples the memory core and the computation units. Specifically, StreamPIM directly constructs a matrix processor from domain-wall nanowires without the usage of CMOS-based computation units. It also designs a domain-wall nanowire-based bus, which can eliminate electromagnetic conversion. StreamPIM further optimizes the performance by leveraging RM internal parallelism. Our evaluation results show that StreamPIM achieves 39.1× higher performance and saves 58.4× energy consumption, compared with the traditional computing platform.

## 中文摘要

赛道存储器（Racetrack Memory，RM）技术提升了存储密度、降低了能耗，并能够构建存内处理（PIM）架构，因而成为解决内存墙问题的有前景方案。RM 可将算术逻辑单元置于其存储阵列内部或附近，以处理主机卸载的任务。尽管已有多个在 RM 中处理的研究，但这些方案都不幸受制于存储核心与计算单元之间松散耦合所导致的数据传输开销。为解决该问题，我们提出 StreamPIM——一种新的 RM 内处理架构，它将存储核心与计算单元紧密耦合。具体而言，StreamPIM 直接由畴壁纳米线构建矩阵处理器，而不使用基于 CMOS 的计算单元；它还设计了一条基于畴壁纳米线的总线，可消除电磁转换。StreamPIM 进一步利用 RM 的内部并行性优化性能。评估结果表明，相比传统计算平台，StreamPIM 取得 39.1× 的性能提升并节省 58.4× 的能耗。

## 英文关键词

Processing-in-memory; Racetrack memory

## 中文关键词

存内处理；赛道存储器

[返回 Session 2C](index.md) · [HPCA 2024 主页](../index.md)
