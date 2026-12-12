---
title: "Mangosteen: Fast Transparent Durability for Linearizable Applications using NVM"
description: "ATC 2024 · Memory · Mangosteen：使用 NVM 为线性一致应用提供快速透明的持久性"
tags:
  - "ATC2024"
  - "non-volatile memory"
  - "durability"
  - "linearizability"
---

# Mangosteen: Fast Transparent Durability for Linearizable Applications using NVM

**中文标题：** Mangosteen：使用 NVM 为线性一致应用提供快速透明的持久性

**所属 Session：** [Memory](index.md) · [ATC 2024](../index.md)

**作者：** Sergey Egorov, Gregory Chockler, Brijesh Dongol, Dan O'Keeffe, Royal Holloway, Sadegh Keshavarzi

**来源：** ATC 2024，pp. 799–816；[官方页面](https://www.usenix.org/conference/atc24/presentation/egorov)

## 英文摘要

The advent of byte-addressable non-volatile memory (NVM) technologies has enabled the development of low-latency high-throughput durable applications, i.e., applications that are capable of recovering from full-system crashes. However, programming such applications is error-prone as efficiency gains often require fine-grained (programmer-controlled) management of low-level persistence instructions. We propose Mangosteen, a high-level programming framework that allows developers to transform an existing linearizable in-memory application to a corresponding durably linearizable version using NVM. Our framework's API consists of a set of callback hooks that interpose on an application's request processing flow with minimal developer effort. Mangosteen executes client operations on DRAM and persists their effects using binary instrumentation and redo logging. Mangosteen's concurrency control facilitates batching of read-write requests to minimize the cost of persistence, while allowing read-only requests to execute concurrently. A novel intra-batch deduplication mechanism further reduces persistence overheads for common OLTP workloads. Our empirical evaluation results show that Mangosteen-enabled applications outperform state-of-the-art solutions across the entire spectrum of read-write ratios. In particular, the Mangosteen-based version of Redis demonstrates throughput gains of between 2×–5× in comparison to prior work.

## 中文摘要

字节可寻址的非易失内存（NVM）技术的出现，使得低时延高吞吐的持久化应用（即能够从整机崩溃中恢复的应用）得以发展。然而，编写这类应用容易出错，因为效率收益往往要求对底层持久化指令进行细粒度（由程序员控制）的管理。我们提出 Mangosteen，一个高层编程框架，它允许开发者使用 NVM 将已有的线性一致内存应用转换为相应的持久线性一致（durably linearizable）版本。我们的框架 API 由一组回调钩子组成，以最小的开发者投入插入到应用的请求处理流程中。Mangosteen 在 DRAM 上执行客户端操作，并通过二进制插桩和重做日志持久化其效果。Mangosteen 的并发控制便于对读写请求进行批处理以最小化持久化代价，同时允许只读请求并发执行。一种新颖的批内去重机制进一步降低了常见 OLTP 负载的持久化开销。我们的实证评估结果表明，Mangosteen 化的应用在整个读写比例范围内都优于最先进方案。具体而言，基于 Mangosteen 的 Redis 相比此前工作将吞吐量提升了 2×–5×。

## 英文关键词

non-volatile memory ; durability ; linearizability ; redo logging ; binary instrumentation

## 中文关键词

非易失内存；持久性；线性一致性；重做日志；二进制插桩

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
