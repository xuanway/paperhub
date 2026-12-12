---
title: "ngAP: Non-blocking Large-scale Automata Processing on GPUs"
description: "ASPLOS 2024 · Session 9A · ngAP：GPU 上的非阻塞大规模自动机处理"
tags:
  - "ASPLOS2024"
  - "Finite State Machine"
  - "GPU"
  - "Parallel Computing"
---

# ngAP: Non-blocking Large-scale Automata Processing on GPUs

**中文标题：** ngAP：GPU 上的非阻塞大规模自动机处理

**所属 Session：** [Session 9A](index.md) · [ASPLOS 2024](../index.md)

**作者：** Tianao Ge, Tong Zhang, Hongyuan Liu

**来源：** ASPLOS 2024 第 1 卷，pp. 268–285；[DOI](https://doi.org/10.1145/3617232.3624848)

## 英文摘要

Finite automata serve as compute kernels for various applications that require high throughput. However, despite the increasing compute power of GPUs, their potential in processing automata remains underutilized. In this work, we identify three major challenges that limit GPU throughput. 1) The available parallelism is insufficient, resulting in underutilized GPU threads. 2) Automata workloads involve significant redundant computations since a portion of states matches with repeated symbols. 3) The mapping between threads and states is switched dynamically, leading to poor data locality. Our key insight is that processing automata “one-symbol-at-a-time” serializes the execution, and thus needs to be revamped. To address these challenges, we propose Non-blocking Automata Processing, which allows parallel processing of different symbols in the input stream and also enables further optimizations: 1) We prefetch a portion of computations to increase the chances of processing multiple symbols simultaneously, thereby utilizing GPU threads better. 2) To reduce redundant computations, we store repeated computations in a memoization table, enabling us to substitute them with table lookups. 3) We privatize some computations to preserve the mapping between threads and states, thus improving data locality. Experimental results demonstrate that our approach outperforms the state-of-the-art GPU automata processing engine by an average of 7.9× and up to 901× across 20 applications.

## 中文摘要

有限自动机作为计算内核，服务于各种需要高吞吐的应用。然而，尽管 GPU 的计算能力不断增强，其处理自动机的潜力仍未得到充分利用。在本工作中，我们识别出限制 GPU 吞吐的三个主要挑战。1）可用并行度不足，导致 GPU 线程利用不足。2）自动机工作负载包含大量冗余计算，因为一部分状态会与重复符号匹配。3）线程与状态之间的映射被动态切换，导致数据局部性差。我们的关键洞见是：以「一次一个符号」的方式处理自动机会使执行串行化，因此需要被革新。为应对这些挑战，我们提出非阻塞自动机处理（Non-blocking Automata Processing），它允许对输入流中的不同符号进行并行处理，并进一步支持以下优化：1）我们预取一部分计算，以提高同时处理多个符号的机会，从而更好地利用 GPU 线程。2）为减少冗余计算，我们将重复出现的计算存储在记忆化表中，使我们能够用查表来替代它们。3）我们对部分计算进行私有化，以保持线程与状态之间的映射，从而改善数据局部性。实验结果表明，在 20 个应用上，我们的方法平均优于最先进的 GPU 自动机处理引擎 7.9×，最高达 901×。

## 英文关键词

Finite State Machine ; GPU ; Parallel Computing

## 中文关键词

有限状态机；GPU；并行计算

[返回 Session 9A](index.md) · [ASPLOS 2024 主页](../index.md)