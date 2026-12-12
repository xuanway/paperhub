---
title: "A Combined Content Addressable Memory and In-Memory Processing Approach for k-Clique Counting Acceleration"
description: "DAC 2024 · "Memory Is the Scribe of the Soul" Be It Volatile or Not · 面向 k-Clique 计数加速的内容可寻址存储器与存内处理联合方法"
tags:
  - "DAC2024"
  - "k-Clique Counting"
  - "Processing-In-Memory"
  - "Content Addressable Memory"
---

# A Combined Content Addressable Memory and In-Memory Processing Approach for k-Clique Counting Acceleration

**中文标题：** 面向 k-Clique 计数加速的内容可寻址存储器与存内处理联合方法

**所属 Session：** ["Memory Is the Scribe of the Soul" Be It Volatile or Not](index.md) · [DAC 2024](../index.md)

**作者：** Xidi Ma, Weichen Zhang, Xueyan Wang, Tianyang Yu, Bi Wu, Gang Qu, Weisheng Zhao

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a257；[DOI](https://doi.org/10.1145/3649329.3656513)

## 英文摘要

k-Clique counting problem plays an important role in graph mining which has seen a growing number of applications. However, current k-Clique counting accelerators cannot meet the performance requirement mainly because they struggle with high data transfer issue incurred by the intensive set intersection operations and the inability of load balancing. In this paper, we propose to solve this problem with a hybrid framework of content addressable memory (CAM) and in-memory processing (PIM). Specifically, we first utilize CAM for binary induced subgraph generation in order to reduce the search space, then we use PIM to implement in-place parallel k-Clique counting through iterative Boolean logic "AND"- like operation. To take full advantage of this combined CAM and PIM framework, we develop dynamic task scheduling strategies that can achieve near optimal load balancing among the PIM arrays. Experimental results demonstrate that, compared with state-of-theart CPU and GPU platforms, our approach achieves speedups of 167.5× and 28.8×, respectively. Meanwhile, the energy efficiency is improved by 788.3× over the GPU baseline.

## 中文摘要

k-Clique 计数问题在图挖掘中具有重要作用，其应用日益增多。然而，当前 k-Clique 计数加速器无法满足性能需求，主要是因为它们难以应对由密集集合求交操作带来的高数据传输问题，以及缺乏负载均衡能力。本文提出以内容可寻址存储器（CAM）与存内处理（PIM）的混合框架来解决该问题。具体而言，我们首先利用 CAM 生成二进制诱导子图以缩小搜索空间，然后利用 PIM 通过类布尔逻辑“与”的迭代操作实现原位并行 k-Clique 计数。为充分发挥这一 CAM 与 PIM 联合框架的优势，我们开发了动态任务调度策略，可在 PIM 阵列之间实现近乎最优的负载均衡。实验结果表明，与最先进的 CPU 和 GPU 平台相比，我们的方法分别取得 167.5× 和 28.8× 的加速。同时，相较 GPU 基线，能效提升了 788.3×。

## 英文关键词

k-Clique Counting ; Processing-In-Memory ; Content Addressable Memory ; Hybrid Framework ; Dynamic Task Scheduling

## 中文关键词

k-Clique 计数；存内处理；内容可寻址存储器；混合框架；动态任务调度

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
