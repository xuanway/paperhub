---
title: "A Difference World: High-performance, NVM-invariant, Software-only Intermittent Computation"
description: "ATC 2024 · Potpourri · 差分世界：高性能、NVM 无关的纯软件间歇计算"
tags:
  - "ATC2024"
  - "intermittent computation"
  - "checkpointing"
  - "non-volatile memory"
---

# A Difference World: High-performance, NVM-invariant, Software-only Intermittent Computation

**中文标题：** 差分世界：高性能、NVM 无关的纯软件间歇计算

**所属 Session：** [Potpourri](index.md) · [ATC 2024](../index.md)

**作者：** Harrison Williams, Saim Ahmad, Matthew Hicks

**来源：** ATC 2024，pp. 1223–1238；[官方页面](https://www.usenix.org/conference/atc24/presentation/williams)

## 英文摘要

Supporting long life, high performance, intermittent computation is an essential challenge in allowing energy harvesting devices to fulfill the vision of smart dust. Intermittent computation is the extension of long-running computation across the frequent, unexpected, power cycles that result from replacing batteries with harvested energy. The most promising intermittent computation support strategies combine programmer direction and compiler analysis to minimize run-time overhead and provide programmer control—without specialized hardware support. While such strategies succeed in reducing the size of non-volatile memory writes due to checkpointing, they must checkpoint continuously. Unfortunately, for Flash-based devices (by far the most ubiquitous), writing checkpoints is slow and gradually kills the device. Without intervention, Flash devices and software-only intermittent computation are fundamentally incompatible. To enable ubiquitous programmer-guided intermittent computation we design and implement CAMEL . The key idea behind CAMEL is the systematic bifurcation of program state into two "worlds" of differing volatility. Programmers compose intermittent programs by stitching together atomic units of computation called tasks. The CAMEL compiler ensures that all within-task data is placed in the volatile world and all between-task data is placed in the non-volatile world. Between tasks, CAMEL swaps the worlds, atomically locking-in the forward progress of the preceding task. In preparation for the next task, CAMEL resolves differences in world view by copying only differences due to the preceding task's updates. This systematic decomposition into a mixed-volatility memory allows—for the first time—long-life and high performance programmer-guided intermittent computation on Flash devices: CAMEL outperforms the state-of-the-art checkpointing system for Flash-based devices by up to 5x while eliminating the need for hardware support, and enables reliable execution of atomic operations where the state-of-the-art fails. Beyond Flash, CAMEL's differential buffer system improves performance by a factor of 2x compared to existing task-based approaches on FRAM platforms.

## 中文摘要

支持长寿命、高性能的间歇计算是让能量采集设备实现智能尘埃（smart dust）愿景的一项关键挑战。间歇计算是指将长时间运行的计算跨越由以采集能量替代电池所引起的频繁、意外的断电周期而延续下去。最有前景的间歇计算支持策略结合程序员指示与编译器分析来最小化运行时开销并提供程序员控制——且无需专门的硬件支持。虽然这类策略成功减少了因检查点而产生的非易失内存写入量，但它们必须持续进行检查点。不幸的是，对于基于 Flash 的设备（迄今为止最为普遍），写入检查点既慢又会逐渐损耗设备。若不加干预，Flash 设备与纯软件间歇计算从根本上是不兼容的。为实现普遍的、程序员引导的间歇计算，我们设计并实现了 CAMEL。CAMEL 背后的核心思想是将程序状态系统性地分裂为两个具有不同易失性的“世界”。程序员通过串联称为 task 的原子计算单元来组合间歇程序。CAMEL 编译器确保所有 task 内的数据被放置于易失世界，而所有 task 间的数据被放置于非易失世界。在 task 之间，CAMEL 交换这两个世界，以原子方式锁定前一个 task 的推进进度。为下一个 task 做准备时，CAMEL 通过仅复制由前一个 task 更新所引起的差异来解决世界观上的差异。这种系统性地分解为混合易失性内存的方式，首次使得在 Flash 设备上进行长寿命且高性能的程序员引导间歇计算成为可能：CAMEL 相比面向 Flash 设备的最先进检查点系统最高快 5×，同时消除了对硬件支持的需求，并能在最先进方案失败的情况下可靠地执行原子操作。在 Flash 之外，CAMEL 的差分缓冲系统在 FRAM 平台上相比现有基于 task 的方法将性能提升 2×。

## 英文关键词

intermittent computation ; checkpointing ; non-volatile memory ; Flash-based devices ; energy harvesting

## 中文关键词

间歇计算；检查点；非易失内存；基于 Flash 的设备；能量采集

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
