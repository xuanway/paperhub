---
title: "Cache-aware Task Decomposition for Efficient Intermittent Computing Systems"
description: "DAC 2024 · Modeling, Software, and Architecture Just Got Smarter · 面向高效间歇计算系统的缓存感知任务分解"
tags:
  - "DAC2024"
  - "intermittent computing"
  - "cache analysis"
  - "abstract interpretation"
---

# Cache-aware Task Decomposition for Efficient Intermittent Computing Systems

**中文标题：** 面向高效间歇计算系统的缓存感知任务分解

**所属 Session：** [Modeling, Software, and Architecture Just Got Smarter](index.md) · [DAC 2024](../index.md)

**作者：** Shuo Xu, Wei Zhang, Mengying Zhao, Zimeng Zhou, Lei Ju

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a167；[DOI](https://doi.org/10.1145/3649329.3657382)

## 英文摘要

Energy harvesting offers a scalable and cost-effective power solution for IoT devices, but it introduces the challenge of frequent and unpredictable power failures due to the unstable environment. To address this, intermittent computing has been proposed, which periodically backs up the system state to non-volatile memory (NVM), enabling robust and sustainable computing even in the face of unreliable power supplies. In modern processors, write back cache is extensively utilized to enhance system performance. However, it poses a challenge during backup operations as it buffers updates to memory, potentially leading to inconsistent system states. One solution is to adopt a write-through cache, which avoids the inconsistency issue but incurs increased memory access latency for each write reference. Some existing work enforces a cache flushing before backups to maintain a consistent system state, resulting in significant backup overhead. In this paper, we point out that although cache delays updates to the main memory, it may preserve a recoverable system state in the main memory. Leveraging this characteristic, we propose a cache-aware task decomposition method that divides an application into multiple tasks, ensuring that no dirty cache lines are evicted during their execution. Furthermore, the cache-aware task decomposition maintains an unchanged memory state during the execution of each task, enabling us to parallelize the backup process with task execution and effectively hide the backup latency. Experimental results with different power traces demonstrate the effectiveness of the proposed system.

## 中文摘要

能量收集为 IoT 设备提供了一种可扩展且经济高效的电源方案，但由于环境不稳定，它引入了频繁且不可预测的断电挑战。为解决这一问题，人们提出了间歇计算，它周期性地将系统状态备份到非易失性存储器（NVM），从而即使在不稳定的供电条件下也能实现鲁棒且可持续的计算。在现代处理器中，回写缓存被广泛用于提升系统性能。然而，它在备份操作期间带来挑战，因为缓存会缓冲对内存的更新，可能导致系统状态不一致。一种解决方案是采用写直达缓存，这避免了不一致问题，但每次写引用都会带来更高的内存访问延迟。一些已有工作在备份前强制执行缓存刷新以保持系统状态一致，导致显著的备份开销。本文指出，尽管缓存延迟了更新到主存的时机，但它可能仍在主存中保持一个可恢复的系统状态。利用这一特性，我们提出一种缓存感知的任务分解方法，将应用划分为多个任务，确保在其执行期间不会驱逐任何脏缓存行。此外，缓存感知任务分解在每个任务的执行期间保持内存状态不变，使我们能够将备份过程与任务执行并行化，并有效隐藏备份延迟。基于不同功耗轨迹的实验结果证明了所提出系统的有效性。

## 英文关键词

intermittent computing ; cache analysis ; abstract interpretation ; task decomposition ; non-volatile memory backup

## 中文关键词

间歇计算；缓存分析；抽象解释；任务分解；非易失性存储器备份

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
