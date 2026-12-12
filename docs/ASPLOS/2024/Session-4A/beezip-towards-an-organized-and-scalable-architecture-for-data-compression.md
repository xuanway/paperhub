---
title: "BeeZip: Towards An Organized and Scalable Architecture for Data Compression"
description: "ASPLOS 2024 · Session 4A · BeeZip：迈向有条理且可扩展的数据压缩架构"
tags:
  - "ASPLOS2024"
  - "data compression"
  - "hardware accelerator"
  - "large sliding window"
---

# BeeZip: Towards An Organized and Scalable Architecture for Data Compression

**中文标题：** BeeZip：迈向有条理且可扩展的数据压缩架构

**所属 Session：** [Session 4A](index.md) · [ASPLOS 2024](../index.md)

**作者：** Ruihao Gao, Zhichun Li, Guangming Tan, Xueqi Li

**来源：** ASPLOS 2024 第 3 卷，pp. 133–148；[DOI](https://doi.org/10.1145/3620666.3651323)

## 英文摘要

Data compression plays a critical role in operating systems and large-scale computing workloads. Its primary objective is to reduce network bandwidth consumption and memory/storage capacity utilization. Given the need to manipulate hash tables, and execute matching operations on extensive data volumes, data compression software has transformed into a resource-intensive CPU task. To tackle this challenge, numerous prior studies have introduced hardware acceleration methods. For example, they have utilized Content-Addressable Memory (CAM) for string matches, incorporated redundant historical copies for each matching component, and so on. While these methods amplify the compression throughput, they often compromise an essential aspect of compression performance: the compression ratio (C.R.). Moreover, hardware accelerators face significant resource costs, especially in memory, when dealing with new large sliding window algorithms. We introduce BeeZip, the first hardware acceleration system designed explicitly for compression with a large sliding window. BeeZip tackles the hardware-level challenge of optimizing both compression ratio and throughput. BeeZip offers architectural support for compression algorithms with the following distinctive attributes: 1) A two-stage compression algorithm adapted for accelerator parallelism, decoupling hash parallelism and match execution dependencies; 2) An organized hash hardware accelerator named BeeHash engine enhanced with dynamic scheduling, which orchestrates hash processes with structured parallelism; 3) A hardware accelerator named HiveMatch engine for the match process, which employs a new scalable parallelism approach and a heterogeneous scale processing unit design to reduce memory resource overhead. Experimental results show that on the Silesia dataset, BeeZip achieves an optimal throughput of 10.42GB/s (C.R. 2.96) and the best C.R. of 3.14 (throughput of 5.95GB/s). Under similar compression ratios, compared to single-threaded/36-threaded software implementations, BeeZip offers accelerator speedups of 23.2×/2.45×, respectively. Against all accelerators we know, BeeZip consistently demonstrates a superior compression ratio, improving by at least 9%.

## 中文摘要

数据压缩在操作系统与大规模计算负载中起着关键作用。其主要目标是降低网络带宽消耗以及内存/存储容量占用。由于需要操纵哈希表并对海量数据执行匹配操作，数据压缩软件已演变为资源密集型的 CPU 任务。为应对这一挑战，许多此前研究引入了硬件加速方法。例如，它们使用内容可寻址内存（CAM）进行字符串匹配，为每个匹配组件引入冗余的历史副本，等等。虽然这些方法提升了压缩吞吐，但它们往往牺牲了压缩性能的一个重要方面：压缩比（C.R.）。此外，硬件加速器在处理新的大滑动窗口算法时面临显著的资源成本，尤其是在内存方面。我们提出 BeeZip，第一个专为大滑动窗口压缩设计的硬件加速系统。BeeZip 解决了在硬件层面同时优化压缩比与吞吐的挑战。BeeZip 为具有以下显著特征的压缩算法提供架构支持：1）一种适配加速器并行性的两阶段压缩算法，将哈希并行与匹配执行的依赖解耦；2）一个名为 BeeHash 引擎的有条理的哈希硬件加速器，增强了动态调度，以结构化的并行方式编排哈希过程；3）一个名为 HiveMatch 引擎的匹配过程硬件加速器，它采用新的可扩展并行方法与异构规模处理单元设计，以减少内存资源开销。实验结果表明，在 Silesia 数据集上，BeeZip 取得 10.42GB/s 的最佳吞吐（C.R. 2.96）以及 3.14 的最佳 C.R.（吞吐 5.95GB/s）。在相近压缩比下，与单线程/36 线程软件实现相比，BeeZip 分别提供 23.2×/2.45× 的加速器加速。与我们所知的所有加速器相比，BeeZip 始终展现出更优的压缩比，至少提升 9%。

## 英文关键词

data compression ; hardware accelerator ; large sliding window ; compression ratio ; hash table

## 中文关键词

数据压缩；硬件加速器；大滑动窗口；压缩比；哈希表

[返回 Session 4A](index.md) · [ASPLOS 2024 主页](../index.md)