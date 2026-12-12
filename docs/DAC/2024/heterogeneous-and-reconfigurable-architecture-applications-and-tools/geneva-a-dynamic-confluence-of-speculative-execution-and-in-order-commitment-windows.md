---
title: "Geneva: A Dynamic Confluence of Speculative Execution and In-Order Commitment Windows"
description: "DAC 2024 · Heterogeneous and Reconfigurable Architecture: Applications and Tools · Geneva：推测执行与顺序提交窗口的动态融合"
tags:
  - "DAC2024"
  - "Dynamic Scheduling"
  - "Speculative Execution"
  - "In-Order Commitment"
---

# Geneva: A Dynamic Confluence of Speculative Execution and In-Order Commitment Windows

**中文标题：** Geneva：推测执行与顺序提交窗口的动态融合

**所属 Session：** [Heterogeneous and Reconfigurable Architecture: Applications and Tools](index.md) · [DAC 2024](../index.md)

**作者：** Yanghee Lee, Jiwon Lee, Jaewon Kwon, Yongju Lee, Won Woo Ro

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a114；[DOI](https://doi.org/10.1145/3649329.3655924)

## 英文摘要

Modern out-of-order microprocessors are increasingly expanding resources such as reorder buffer (ROB) and instruction queue (IQ) for memory-level parallelism (MLP). While this expansion effectively addresses the memory wall challenge, it also incurs notable cost and energy trade-offs. To tackle this, we propose Geneva, a microarchitecture that improves performance and saves energy. Geneva reallocates a portion of an ROB to serve as a dynamic queue (DQ), used as an ROB, IQ, or both depending on operational needs. Geneva saves energy by 15.6% and improves performance by 2.6% compared to the conventional out-of-order core.

## 中文摘要

现代乱序微处理器为提升内存级并行（MLP）而不断扩大重排序缓冲（ROB）和指令队列（IQ）等资源。虽然这种扩张有效应对了内存墙挑战，但也带来了显著的成本与能耗权衡。为应对这一问题，我们提出 Geneva，一种可提升性能并节省能耗的微架构。Geneva 将一部分 ROB 重新分配为一个动态队列（DQ），并根据运行需求将其用作 ROB、IQ 或两者兼用。与传统乱序核相比，Geneva 节省了 15.6% 的能耗并将性能提升了 2.6%。

## 英文关键词

Dynamic Scheduling ; Speculative Execution ; In-Order Commitment ; Reorder Buffer (ROB) ; Memory-Level Parallelism (MLP)

## 中文关键词

动态调度；推测执行；顺序提交；重排序缓冲（ROB）；内存级并行（MLP）

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
