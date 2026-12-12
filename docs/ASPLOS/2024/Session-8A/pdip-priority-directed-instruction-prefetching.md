---
title: "PDIP: Priority Directed Instruction Prefetching"
description: "ASPLOS 2024 · Session 8A · PDIP：优先级导向的指令预取"
tags:
  - "ASPLOS2024"
  - "instruction prefetching"
  - "fetch directed prefetching"
  - "front-end stalls"
---

# PDIP: Priority Directed Instruction Prefetching

**中文标题：** PDIP：优先级导向的指令预取

**所属 Session：** [Session 8A](index.md) · [ASPLOS 2024](../index.md)

**作者：** Bhargav Reddy Godala, Sankara Prasad Ramesh, Gilles A. Pokam, Jared Stark, Andre Seznec, Dean Tullsen, David I. August

**来源：** ASPLOS 2024 第 2 卷，pp. 846–861；[DOI](https://doi.org/10.1145/3620665.3640394)

## 英文摘要

Modern server workloads have large code footprints which are prone to front-end bottlenecks due to instruction cache capacity misses. Even with the aggressive fetch directed instruction prefetching (FDIP), implemented in modern processors, there are still significant front-end stalls due to I-Cache misses. A major portion of misses that occur on a BPU-predicted path are tolerated by FDIP without causing stalls. Prior work on instruction prefetching, however, has not been designed to work with FDIP processors. Their singular goal is reducing I-Cache misses, whereas FDIP processors are designed to tolerate them. Designing an instruction prefetcher that works in conjunction with FDIP requires identifying the fraction of cache misses that impact front-end performance (that are not fully hidden by FDIP), and only targeting them. In this paper, we propose Priority Directed Instruction Prefetching (PDIP), a novel instruction prefetching technique that complements FDIP by issuing prefetches for only targets where FDIP struggles – along the resteer path of front-end stall-causing events. PDIP identifies these targets and associates them with a trigger for future prefetch. At a 43.5KB budget, PDIP achieves up to 5.1% IPC speedup on important workloads such as cassandra and a geomean IPC speedup of 3.2% across 16 benchmarks.

## 中文摘要

现代服务器工作负载具有庞大的代码足迹，容易因指令缓存容量缺失而出现前端瓶颈。即使采用现代处理器中实现的激进取指导向指令预取（FDIP），仍然存在由 I-Cache 缺失引起的显著前端停顿。在 BPU 预测路径上发生的缺失中有很大一部分被 FDIP 容忍而不引起停顿。然而，先前的指令预取工作并未设计为与 FDIP 处理器协同工作。它们唯一的目标是减少 I-Cache 缺失，而 FDIP 处理器则被设计为容忍缺失。设计与 FDIP 协同工作的指令预取器，需要识别那些影响前端性能的缓存缺失比例（即未被 FDIP 完全隐藏的缺失），并只针对它们。本文提出优先级导向的指令预取（PDIP），一种新颖的指令预取技术，它通过只对 FDIP 难以处理的目标——即引起前端停顿事件的重定向（resteer）路径上的目标——发出预取，来补充 FDIP。PDIP 识别这些目标并将其与未来预取的触发条件关联。在 43.5KB 的预算下，PDIP 在 cassandra 等重要工作负载上取得最高 5.1% 的 IPC 加速，在 16 个基准上取得 3.2% 的几何平均 IPC 加速。

## 英文关键词

instruction prefetching ; fetch directed prefetching ; front-end stalls ; instruction cache ; IPC speedup

## 中文关键词

指令预取；取指导向预取；前端停顿；指令缓存；IPC 加速

[返回 Session 8A](index.md) · [ASPLOS 2024 主页](../index.md)