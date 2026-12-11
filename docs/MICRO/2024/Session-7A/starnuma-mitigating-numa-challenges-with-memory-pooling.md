---
title: "StarNUMA: Mitigating NUMA Challenges with Memory Pooling"
description: "MICRO 2024 · Session 7A · StarNUMA：以内存池化缓解 NUMA 挑战"
tags:
  - "MICRO2024"
  - "NUMA"
  - "Memory Pooling"
  - "CXL"
---

# StarNUMA: Mitigating NUMA Challenges with Memory Pooling

**中文标题：** StarNUMA：以内存池化缓解 NUMA 挑战

**所属 Session：** [Session 7A](index.md) · [MICRO 2024](../index.md)

**作者：** Albert Cho, Alexandros Daglis

**来源：** MICRO 2024，pp. 997–1012；[DOI](https://doi.org/10.1109/MICRO61859.2024.00077)

## 英文摘要

Large multi-socket machines are mission-critical high-performance systems for workloads requiring massive memory shared by hundreds of processors. Beyond eight sockets, such systems typically feature multi-hop inter-socket networks, exacerbating the Non-Uniform Memory Access (NUMA) challenge. NUMA effects stem from major disparity in latency and bandwidth characteristics of local and remote memory, often in the 4–10× range. While judicious data placement across the distributed memory's fragments can ameliorate NUMA effects, we observe that in challenging workloads with irregular access patterns, a large fraction of accessed pages are "vagabond": being actively shared by multiple sockets, they lack a fitting home socket location. On 16-socket systems, such pages incur up to 75% remote memory accesses, which encounter significant latency overheads and bandwidth bottlenecks. StarNUMA introduces a new architectural block for multi-socket architectures to ameliorate the challenge posed by vagabond pages. By leveraging the capabilities of the emerging CXL interconnect, StarNUMA augments a typical NUMA architecture with a memory pool that is directly accessible by every socket in a single high-bandwidth interconnect hop. We show that placement of vagabond pages in StarNUMA's memory pool effectively curbs the latency overheads and queuing delays of the bandwidth-constrained multi-hop inter-socket network, reducing the average memory access time of 16-socket systems by 48%. In turn, faster memory access yields performance improvements of 1.54× on average, and up to 2.17×.

## 中文摘要

大型多路（multi-socket）机器是任务关键的高性能系统，用于需要由数百个处理器共享海量内存的工作负载。当插槽数超过八个时，这类系统通常具备多跳的插槽间网络，从而加剧了非一致内存访问（NUMA）的挑战。NUMA 效应源自本地与远程内存在时延及带宽特性上的显著差异，通常达 4–10× 量级。虽然在分布式内存各片段之间审慎地放置数据可以缓解 NUMA 效应，但我们观察到，在访问模式不规则的高难度工作负载中，相当大比例的被访问页面是“流浪页”（vagabond）：它们被多个插槽活跃地共享，因而没有合适的归属插槽位置。在 16 插槽系统上，此类页面会引发最高 75% 的远程内存访问，而这些访问会遭遇显著的时延开销与带宽瓶颈。StarNUMA 为多插槽架构引入了一个新的架构模块，以缓解流浪页带来的挑战。借助新兴 CXL 互连的能力，StarNUMA 在典型 NUMA 架构上增加了一个内存池，每个插槽都可通过单跳高带宽互连直接访问该内存池。我们表明，将流浪页放置在 StarNUMA 的内存池中，能有效抑制受带宽约束的多跳插槽间网络的时延开销与排队延迟，使 16 插槽系统的平均内存访问时间缩短 48%。而更快的内存访问进而带来平均 1.54×、最高 2.17× 的性能提升。

## 英文关键词

NUMA; memory pooling; CXL; vagabond pages; multi-socket architecture

## 中文关键词

NUMA；内存池化；CXL；流浪页；多插槽架构

## 代码与研究制品

- 代码仓库：[https://github.com/albertycho/StarNUMA_Artifact](https://github.com/albertycho/StarNUMA_Artifact)
- 研究制品归档：[https://doi.org/10.5281/zenodo.13732147](https://doi.org/10.5281/zenodo.13732147)

以上入口来自论文正文或 Artifact 附录。

[返回 Session 7A](index.md) · [MICRO 2024 主页](../index.md)
