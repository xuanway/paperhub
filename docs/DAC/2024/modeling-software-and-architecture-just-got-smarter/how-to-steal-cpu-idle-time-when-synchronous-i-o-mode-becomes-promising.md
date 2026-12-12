---
title: "How to Steal CPU Idle Time When Synchronous I/O Mode Becomes Promising"
description: "DAC 2024 · Modeling, Software, and Architecture Just Got Smarter · 当同步 I/O 模式变得有前景时如何窃取 CPU 空闲时间"
tags:
  - "DAC2024"
  - "synchronous I/O"
  - "CPU idle time stealing"
  - "ultra-low-latency storage"
---

# How to Steal CPU Idle Time When Synchronous I/O Mode Becomes Promising

**中文标题：** 当同步 I/O 模式变得有前景时如何窃取 CPU 空闲时间

**所属 Session：** [Modeling, Software, and Architecture Just Got Smarter](index.md) · [DAC 2024](../index.md)

**作者：** Chun-Feng Wu, Yuan-Hao Chang, Ming-Chang Yang, Tei-Wei Kuo

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a150；[DOI](https://doi.org/10.1145/3649329.3655929)

## 英文摘要

The advent of Ultra-Low-Latency storage devices has narrowed the performance gap between storage and CPU in computing platforms, facilitating synchronous I/O adoption. Yet, this approach introduces substantial busy waiting time and underutilizes computing units. To address this, we propose a light-weighted Idle-Time-Stealing (ITS) design. This involves a self-improving thread conducting prefetching for high-priority processes during synchronous I/O, and an I/O-waiting process continuing subsequent instruction executions when justifiable. Another thread, the self-sacrificing thread, proactively switches low-priority process I/O requests from synchronous to asynchronous mode, prioritizing high-priority executions. Experimental results demonstrate the effectiveness of our ITS design in reducing CPU idle time.

## 中文摘要

超低延迟存储设备的出现缩小了计算平台中存储与 CPU 之间的性能差距，促进了同步 I/O 的采用。然而，该方法引入了大量忙等待时间，并使计算单元利用不足。为解决这一问题，我们提出一种轻量级的空闲时间窃取（ITS）设计。该设计包含一个自改进线程，在同步 I/O 期间为高优先级进程执行预取；以及一个 I/O 等待进程，在合理时继续后续指令的执行。另一个线程——自我牺牲线程——主动将低优先级进程的 I/O 请求从同步模式切换为异步模式，优先保障高优先级执行。实验结果表明，我们的 ITS 设计在减少 CPU 空闲时间方面是有效的。

## 英文关键词

synchronous I/O ; CPU idle time stealing ; ultra-low-latency storage ; prefetching ; I/O request switching

## 中文关键词

同步 I/O；CPU 空闲时间窃取；超低延迟存储；预取；I/O 请求切换

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
