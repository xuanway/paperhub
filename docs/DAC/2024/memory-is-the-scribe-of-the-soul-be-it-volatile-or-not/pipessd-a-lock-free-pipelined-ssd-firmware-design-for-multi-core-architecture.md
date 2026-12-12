---
title: "PipeSSD: A Lock-free Pipelined SSD Firmware Design for Multi-core Architecture"
description: "DAC 2024 · "Memory Is the Scribe of the Soul" Be It Volatile or Not · PipeSSD：面向多核架构的无锁流水化 SSD 固件设计"
tags:
  - "DAC2024"
  - "SSD Firmware"
  - "Flash Translation Layer"
  - "Multi-core Architecture"
---

# PipeSSD: A Lock-free Pipelined SSD Firmware Design for Multi-core Architecture

**中文标题：** PipeSSD：面向多核架构的无锁流水化 SSD 固件设计

**所属 Session：** ["Memory Is the Scribe of the Soul" Be It Volatile or Not](index.md) · [DAC 2024](../index.md)

**作者：** DU Zelin, LI Shaoqi, HUANG Zixuan, XUE Jin, HUANG Kecheng, WANG Tianyu, SHAO Zili

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a170；[DOI](https://doi.org/10.1145/3649329.3657384)

## 英文摘要

Modern SSD firmware is continuously optimized for higher parallelism to match the growing frontend PCIe bandwidth with more backend flash channels. Although a multi-core microprocessor is typically adopted to concurrently process independent NVMe requests from multiple NVMe queues, the existing one-to-many thread-request mapping model with each thread serving one or more incoming I/O requests has poor scalability due to severe lock contention problem, especially in cache management. In this paper, we first conduct experiments on an open-channel NVMe SSD to exhibit the lock contention problem in the oneto-many thread-request mapping model when multiple threads compete for the cacheline, which occupies more than 50% of the long-tail request latency. To mitigate this, we propose PipeSSD, a lock-free pipeline-based SSD firmware design with a many-to-one thread-request mapping model that assigns multiple threads to serve different stages of each I/O request in a pipelined way. Three novel designs are introduced in PipeSSD: 1) a loop-free request processing pipeline with a postponed cache stage to reduce cacheline competition; 2) a lock-free cache management scheme to ensure consistent cache behavior; and 3) a FIFO-based inter-stage request flow for correct request dependencies. We implement PipeSSD on real hardware and evaluate its performance on a multi-core NVMe SSD prototype. The evaluation results show that PipeSSD has a significant throughput improvement compared to the state-of-the-art multi-core SSD firmware.

## 中文摘要

现代 SSD 固件不断被优化以获得更高的并行度，以使不断增长的前端 PCIe 带宽与更多后端闪存通道相匹配。尽管通常采用多核微处理器来并发处理来自多个 NVMe 队列的独立 NVMe 请求，但现有的一对多线程-请求映射模型（每个线程服务一个或多个到达的 I/O 请求）因严重的锁竞争问题而具有较差的可扩展性，这在缓存管理中尤为突出。本文首先在开放通道 NVMe SSD 上开展实验，以展示一对多线程-请求映射模型中的锁竞争问题：当多个线程争用同一缓存行时，其占据了长尾请求延迟的 50% 以上。为缓解该问题，我们提出 PipeSSD，一种基于无锁流水线的 SSD 固件设计，采用多对一的线程-请求映射模型，将多个线程以流水化方式分配服务于每个 I/O 请求的不同阶段。PipeSSD 引入三项新颖设计：1）一条无循环的请求处理流水线，并采用推迟的缓存阶段以减少缓存行竞争；2）一种无锁缓存管理方案以确保缓存行为的一致性；3）一种基于 FIFO 的级间请求流转，以保证请求依赖关系的正确性。我们在真实硬件上实现了 PipeSSD，并在多核 NVMe SSD 原型上评估其性能。评估结果表明，与最先进的多核 SSD 固件相比，PipeSSD 具有显著的吞吐率提升。

## 英文关键词

SSD Firmware ; Flash Translation Layer ; Multi-core Architecture ; Pipeline Design ; Lock-free Cache Management

## 中文关键词

SSD 固件；闪存转换层；多核架构；流水线设计；无锁缓存管理

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
