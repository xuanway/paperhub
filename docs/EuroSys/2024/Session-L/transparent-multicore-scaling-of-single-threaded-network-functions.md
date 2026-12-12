---
title: "Transparent Multicore Scaling of Single-Threaded Network Functions"
description: "EuroSys 2024 · Session L · 单线程网络函数的透明多核扩展"
tags:
  - "EuroSys2024"
  - "Network functions"
  - "Transparent scaling"
  - "Concurrency"
---

# Transparent Multicore Scaling of Single-Threaded Network Functions

**中文标题：** 单线程网络函数的透明多核扩展

**所属 Session：** [Session L](index.md) · [EuroSys 2024](../index.md)

**作者：** Lei Yan, Yueyang Pan, Diyu Zhou, George Candea, Sanidhya Kashyap（EPFL）

**来源：** EuroSys 2024，pp. 1142–1159；[DOI](https://doi.org/10.1145/3627703.3629591)

## 英文摘要

This paper presents NFOS, a programming model, runtime, and profiler for productively developing software network functions (NFs) that scale on multicore machines. Writing shared-state concurrent systems that are both correct and scalable is still a serious challenge, which is why NFOS insulates developers from writing concurrent code. In the NFOS programming model, developers write their NF as a sequential program, concerning themselves with the NF logic instead of parallelism and shared-state synchronization. The NFOS abstractions are both familiar to the NF programmer and convey to the NFOS runtime crucial information that enables it to correctly execute the NF's packet processing in parallel on multiple cores. Paired with NFOS's domain-specific concurrent data structures, this parallelism scales the NF transparently, obviating the need for developers to write concurrent code. We show that serial, stateful NFs run atop NFOS achieve scalability on par with their concurrent, hand-optimized counterparts in Cisco VPP [8]. Some scalability bottlenecks are inherent to the NF's semantics, and thus cannot be resolved while preserving those semantics. NFOS identifies the root causes of such bottlenecks and provides scalability recipes that guide developers in relaxing the NF's semantics to eliminate these bottlenecks. We present examples where such NFOS-guided relaxation of NF semantics further improves scalability by 2× to 91×.

## 中文摘要

本文提出 NFOS，它包含一套编程模型、一个运行时和一个性能剖析器，用于高效地开发能够在多核机器上扩展的软件网络功能（NF）。编写既正确又可扩展的共享状态并发系统仍然是一项严峻挑战，正因如此，NFOS 使开发者无需亲自编写并发代码。在 NFOS 编程模型中，开发者以顺序程序的方式编写其 NF，只关注 NF 逻辑，而不必操心并行性与共享状态同步。NFOS 的抽象既为 NF 程序员所熟悉，又能向 NFOS 运行时传达关键信息，使运行时能够在多个核上正确地并行执行 NF 的数据包处理。结合 NFOS 的领域专用并发数据结构，这种并行化可以透明地扩展 NF，开发者因此无需编写任何并发代码。我们表明，在 NFOS 之上运行的有状态串行 NF 能够获得与 Cisco VPP [8] 中手工优化过的并发实现相当的扩展性。有些扩展性瓶颈源自 NF 语义本身，因此在保持这些语义的前提下无法消除。NFOS 能够识别此类瓶颈的根本原因，并提供可扩展性配方，指导开发者放宽 NF 的语义以消除这些瓶颈。我们给出的示例表明，这种由 NFOS 指导的 NF 语义放宽可以进一步将扩展性提升 2× 到 91×。

## 英文关键词

Network functions; Transparent scaling; Concurrency; Performance profiling and debugging

## 中文关键词

网络函数；透明扩展；并发；性能剖析与调试

[返回 Session L](index.md) · [EuroSys 2024 主页](../index.md)
