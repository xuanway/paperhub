---
title: "Expeditious High-Concurrency MicroVM SnapStart in Persistent Memory with an Augmented Hypervisor"
description: "ATC 2024 · Virtualization · 在持久内存中借助增强型 hypervisor 实现快速高并发 microVM SnapStart"
tags:
  - "ATC2024"
  - "microVM"
  - "snapshot"
  - "persistent memory"
---

# Expeditious High-Concurrency MicroVM SnapStart in Persistent Memory with an Augmented Hypervisor

**中文标题：** 在持久内存中借助增强型 hypervisor 实现快速高并发 microVM SnapStart

**所属 Session：** [Virtualization](index.md) · [ATC 2024](../index.md)

**作者：** Xingguo Pang, Yanze Zhang, Liu Liu, Dazhao Cheng, Chengzhong Xu, Xiaobo Zhou

**来源：** ATC 2024，pp. 985–998；[官方页面](https://www.usenix.org/conference/atc24/presentation/pang)

## 英文摘要

The industry has embraced snapshotting to tackle the cold starts and efficiently manage numerous short-lived functions for microservice-native architectures, serverless computing, proach FaaSnap, while innovative in reducing page faults during on-demand paging through prefetching the profiled working set pages into DRAM, incurs high caching overheads and I/O demands, potentially degrading system efficiency. This paper introduces PASS, a system leveraging byteaddressable persistent memory (PMEM) for cost-effective and highly concurrent MicroVM SnapStart execution. PASS, functioning as a PMEM-aware augmented hypervisor in the user space, revolutionizes MicroVM memory restoration. It constructs complete address indexing of the guest memory mapped to single-tier PMEM space, enabling zero-copy ondemand paging by exploiting PMEM's direct access feature. This approach bypasses the cache layer and maintains guest OS transparency, avoiding invasive modifications. Experimental results, derived from real-world applications, reveal that PASS substantially decreases SnapStart execution time, achieving up to 72% reduction compared to the Firecracker hypervisor on the PMEM filesystem, and 47% reduction compared to FaaSnap. Moreover, PASS achieves double the maximum concurrency compared to both Firecracker and FaaSnap. It improves the cost-effectiveness by 2.2x and 1.6x over the Firecracker and FaaSnap, respectively.

## 中文摘要

业界已采用快照技术来应对冷启动，并为微服务原生架构、无服务器计算等高效管理大量短生命周期函数。先前方法 FaaSnap 虽然在通过将剖析得到的工作集页面预取到 DRAM 以减少按需分页过程中的缺页方面具有创新性，但会带来高昂的缓存开销和 I/O 需求，可能降低系统效率。本文提出 PASS，一个利用字节可寻址持久内存（PMEM）实现高性价比且高并发 microVM SnapStart 执行的系统。PASS 作为用户空间的 PMEM 感知增强型 hypervisor 运行，革新了 microVM 的内存恢复。它为映射到单层 PMEM 空间的客户机内存构建完整的地址索引，利用 PMEM 的直接访问特性实现零拷贝按需分页。该方法绕过了缓存层并保持客户机操作系统透明，避免了侵入式修改。来自真实应用的实验结果表明，PASS 大幅降低 SnapStart 执行时间，相比 PMEM 文件系统上的 Firecracker hypervisor 最多降低 72%，相比 FaaSnap 降低 47%。此外，PASS 的最大并发度是 Firecracker 和 FaaSnap 的两倍。相比 Firecracker 和 FaaSnap，它将成本效益分别提升 2.2 倍和 1.6 倍。

## 英文关键词

microVM ; snapshot ; persistent memory ; SnapStart ; on-demand paging

## 中文关键词

microVM；快照；持久内存；SnapStart；按需分页

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
