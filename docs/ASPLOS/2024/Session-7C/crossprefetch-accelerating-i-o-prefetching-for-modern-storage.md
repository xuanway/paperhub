---
title: "CrossPrefetch: Accelerating I/O Prefetching for Modern Storage"
description: "ASPLOS 2024 · Session 7C · CrossPrefetch：面向现代存储的 I/O 预取加速"
tags:
  - "ASPLOS2024"
  - "I/O prefetching"
  - "operating system"
  - "user-level runtime"
---

# CrossPrefetch: Accelerating I/O Prefetching for Modern Storage

**中文标题：** CrossPrefetch：面向现代存储的 I/O 预取加速

**所属 Session：** [Session 7C](index.md) · [ASPLOS 2024](../index.md)

**作者：** Shaleen Garg, Jian Zhang, Rekha Pitchumani, Manish Parashar, Bing Xie, Sudarsun Kannan

**来源：** ASPLOS 2024 第 1 卷，pp. 102–116；[DOI](https://doi.org/10.1145/3617232.3624872)

## 英文摘要

We introduce CrossPrefetch, a novel cross-layered I/O prefetching mechanism that operates across the OS and a user-level runtime to achieve optimal performance. Existing OS prefetching mechanisms suffer from rigid interfaces that do not provide information to applications on the prefetch effectiveness, suffer from high concurrency bottlenecks, and are inefficient in utilizing available system memory. CrossPrefetch addresses these limitations by dividing responsibilities between the OS and runtime, minimizing overhead, and achieving low cache misses, lock contentions, and higher I/O performance. CrossPrefetch tackles the limitations of rigid OS prefetching interfaces by maintaining and exporting cache state and prefetch effectiveness to user-level runtimes. It also addresses scalability and concurrency bottlenecks by distinguishing between regular I/O and prefetch operations paths and introduces fine-grained prefetch indexing for shared files. Finally, CrossPrefetch designs low-interference access pattern prediction combined with support for adaptive and aggressive techniques to exploit memory capacity and storage bandwidth. Our evaluation of CrossPrefetch, encompassing microbenchmarks, macrobenchmarks, and real-world workloads, illustrates performance gains of up to 1.22x-3.7x in I/O throughput. We also evaluate CrossPrefetch across different file systems and local and remote storage configurations.

## 中文摘要

我们提出 CrossPrefetch，一种新颖的跨层 I/O 预取机制，它横跨操作系统与用户级运行时协同工作，以实现最优性能。现有的操作系统预取机制受制于僵化的接口：它们不向应用提供预取有效性的信息，存在高并发瓶颈，并且在利用可用系统内存方面效率低下。CrossPrefetch 通过在操作系统与运行时之间划分职责来解决这些局限，从而最小化开销，并实现较低的缓存缺失、锁竞争以及更高的 I/O 性能。CrossPrefetch 通过维护并向用户级运行时导出缓存状态和预取有效性，解决了操作系统预取接口僵化的局限。它还通过区分常规 I/O 与预取操作路径，并为共享文件引入细粒度预取索引，解决了可扩展性与并发瓶颈。最后，CrossPrefetch 设计了低干扰的访问模式预测，并结合自适应且激进的技术，以充分利用内存容量与存储带宽。我们对 CrossPrefetch 的评估涵盖微基准、宏基准和真实工作负载，展示了 I/O 吞吐量最高 1.22x-3.7x 的性能提升。我们还跨不同文件系统以及本地和远程存储配置评估了 CrossPrefetch。

## 英文关键词

I/O prefetching ; operating system ; user-level runtime ; cache state ; access pattern prediction

## 中文关键词

I/O 预取；操作系统；用户级运行时；缓存状态；访问模式预测

[返回 Session 7C](index.md) · [ASPLOS 2024 主页](../index.md)