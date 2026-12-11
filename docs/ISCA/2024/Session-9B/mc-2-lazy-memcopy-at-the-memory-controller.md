---
title: "(MC)2: Lazy MemCopy at the Memory Controller"
description: "ISCA 2024 · Session 9B · (MC)2：内存控制器中的惰性内存拷贝"
tags:
  - "ISCA2024"
  - "lazy copy"
  - "memcpy"
  - "data transfer"
---

# (MC)2: Lazy MemCopy at the Memory Controller

**中文标题：** (MC)2：内存控制器中的惰性内存拷贝

**所属 Session：** [Session 9B](index.md) · [ISCA 2024](../index.md)

**作者：** Aditya K Kamath, Simon Peter

**来源：** ISCA 2024，pp. 1112–1128；[DOI](https://doi.org/10.1109/ISCA59077.2024.00084)

## 英文摘要

(MC)2 is a lazy memory copy mechanism which can be used within memcpy-like functions to significantly reduce the CPU overhead for copies that are sparsely accessed. It can also hide copy latencies by enhancing the CPU's ability to execute them asynchronously. (MC)2's lazy memcpy avoids copying data at the time of invocation. Instead, (MC)2 tracks prospective copies. If copied data is later accessed by a CPU or the cache, (MC)2 uses the tracking information to lazily execute a copy, when necessary. Placing (MC)2 at the memory controller puts it at the perfect vantage point to eliminate the largest source of memcpy overhead—CPU stalls due to cache misses in the critical path—while imposing minimal overhead itself. (MC)2 consists of three main components: memory controller extensions that implement a lazy memcpy operation, a new instruction exposing the lazy memcpy, and a flexible software wrapper with semantics identical to memcpy. We implement and evaluate (MC)2 in the gem5 simulator using a variety of microbenchmarks and workloads, including Google's Protobuf, where (MC)2 provides a 43% speed-up and Linux huge page copy-on-write faults, where (MC)2 provides 250× lower latency.

## 中文摘要

(MC)2 是一种惰性内存拷贝机制，可用于类似 memcpy 的函数中，以显著降低被稀疏访问的拷贝所带来的 CPU 开销。它还可以通过增强 CPU 异步执行拷贝的能力来隐藏拷贝延迟。(MC)2 的惰性 memcpy 在调用时并不拷贝数据。相反，(MC)2 会跟踪（track）潜在的拷贝。如果被拷贝的数据随后被 CPU 或缓存访问，(MC)2 便利用这些跟踪信息在必要时惰性地执行拷贝。将 (MC)2 置于内存控制器中，使其处于绝佳的观察位置，从而能够消除 memcpy 开销的最大来源——关键路径上因缓存缺失而导致的 CPU 停顿，同时其自身引入的开销极小。(MC)2 由三个主要组件构成：实现惰性 memcpy 操作的内存控制器扩展、一条暴露该惰性 memcpy 的新指令，以及一个语义与 memcpy 完全相同的灵活软件封装（wrapper）。我们在 gem5 模拟器中使用多种微基准与负载实现并评估了 (MC)2，其中包括 Google 的 Protobuf，此时 (MC)2 带来 43% 的加速；以及 Linux 大页写时复制（copy-on-write）缺页处理，此时 (MC)2 实现了 250 倍更低的延迟。

## 英文关键词

lazy copy; memcpy; data transfer; memory controller; memory; DRAM

## 中文关键词

惰性拷贝；memcpy；数据传输；内存控制器；内存；DRAM

[返回 Session 9B](index.md) · [ISCA 2024 主页](../index.md)
