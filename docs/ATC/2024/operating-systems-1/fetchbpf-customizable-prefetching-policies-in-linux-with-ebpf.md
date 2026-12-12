---
title: "FetchBPF: Customizable Prefetching Policies in Linux with eBPF"
description: "ATC 2024 · Operating Systems 1 · FetchBPF：用 eBPF 在 Linux 中实现可定制的预取策略"
tags:
  - "ATC2024"
  - "eBPF"
  - "prefetching policy"
  - "Linux kernel"
---

# FetchBPF: Customizable Prefetching Policies in Linux with eBPF

**中文标题：** FetchBPF：用 eBPF 在 Linux 中实现可定制的预取策略

**所属 Session：** [Operating Systems 1](index.md) · [ATC 2024](../index.md)

**作者：** Xuechun Cao, Shaurya Patel, Soo Yee Lim, Xueyuan Han, Thomas Pasquier

**来源：** ATC 2024，pp. 369–378；[官方页面](https://www.usenix.org/conference/atc24/presentation/cao)

## 英文摘要

Monolithic operating systems are infamously complex. Linux in particular has a tendency to intermingle policy and mechanisms in a manner that hinders modularity. This is especially problematic when developers aim to finely optimize performance, since it is often the case that a default policy in Linux, while performing well on average, cannot achieve the optimal performance in all circumstances. However, developing and maintaining a bespoke kernel to satisfy the need of a specific application is usually an unrealistic endeavor due to the high software engineering cost. Therefore, we need a mechanism to easily customize kernel policies and its behavior. In this paper, we design a framework called FetchBPF that addresses this problem in the context of memory prefetching. FetchBPF extends the widely used eBPF framework to allow developers to easily express, develop, and deploy prefetching policies without modifying the kernel codebase. We implement various memory prefetching policies from the literature and demonstrate that our deployment model incurs negligible overhead as compared to the equivalent native kernel implementation.

## 中文摘要

单体式操作系统以复杂著称。Linux 尤其倾向于把策略与机制混在一起，从而妨碍模块化。当开发者希望精细地优化性能时，这一问题尤为突出，因为 Linux 中的默认策略往往在平均意义上表现良好，却无法在所有情形下都达到最优性能。然而，由于高昂的软件工程成本，为满足特定应用的需求而开发并维护定制内核通常并不现实。因此，我们需要一种能够轻松定制内核策略及其行为的机制。本文针对内存预取这一问题设计了名为 FetchBPF 的框架。FetchBPF 扩展了广泛使用的 eBPF 框架，使开发者无需修改内核代码库即可轻松表达、开发与部署预取策略。我们实现了文献中的多种内存预取策略，并证明与等效的原生内核实现相比，我们的部署模型所带来的额外开销可以忽略不计。

## 英文关键词

eBPF ; prefetching policy ; Linux kernel ; memory prefetching ; modularity

## 中文关键词

eBPF；预取策略；Linux 内核；内存预取；模块化

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
