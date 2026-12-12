---
title: "Pronghorn: Effective Checkpoint Orchestration for Serverless Hot-Starts"
description: "EuroSys 2024 · Session D · Pronghorn：面向 Serverless 热启动的高效检查点编排"
tags:
  - "EuroSys2024"
  - "Serverless Computing"
  - "Checkpoint-Restore"
  - "Just-in-Time Compilation"
---

# Pronghorn: Effective Checkpoint Orchestration for Serverless Hot-Starts

**中文标题：** Pronghorn：面向 Serverless 热启动的高效检查点编排

**所属 Session：** [Session D](index.md) · [EuroSys 2024](../index.md)

**作者：** Sumer Kohli（Stanford University）；Shreyas Kharbanda（Cornell University）；Rodrigo Bruno（INESC-ID, IST, ULisboa）；Joao Carreira（University of California, Berkeley）；Pedro Fonseca（Purdue University）

**来源：** EuroSys 2024，pp. 298–316；[DOI](https://doi.org/10.1145/3627703.3629556)

## 英文摘要

Serverless computing allows developers to deploy and scale stateless functions in ephemeral workers easily. As a result, serverless computing has been widely used for many applications, such as computer vision, video processing, and HTML generation. However, we find that the stateless nature of serverless computing wastes many of the important benefits modern language runtimes have to offer. A notable example is the extensive profiling and Just-in-Time (JIT) compilation effort that runtimes implement to achieve acceptable performance of popular high-level languages, such as Java, JavaScript, and Python. Unfortunately, when modern language runtimes are naively adopted in serverless computing, all of these efforts are lost upon worker eviction. Checkpoint-restore methods alleviate the problem by resuming workers from snapshots taken after initial ization. However, production-grade language runtimes can take up to thousands of invocations to fully optimize a single function, thus rendering naive checkpoint-restore policies ineffective. This paper proposes Pronghorn, a snapshot serverless orchestrator that automatically monitors the function performance and decides (1) when it is the right moment to take a snapshot and (2) which snapshot to use for new workers. Pronghorn is agnostic to the underlying platform and JIT runtime, thus easing its integration into existing runtimes and worker deployment environments (container, virtual machine, etc.). On a set of representative serverless benchmarks, Pronghorn provides end-to-end median latency improvements of 37.2% across 9 out of 13 benchmarks (20-58% latency reduction) when compared to state-of-art checkpointing policies.

## 中文摘要

Serverless 计算使开发者能够轻松地在临时工作节点上部署并伸缩无状态函数，因此已广泛应用于计算机视觉、视频处理与 HTML 生成等众多场景。然而作者发现，Serverless 计算的无状态特性浪费了现代语言运行时所能提供的大量重要收益。一个显著例子是运行时为实现 Java、JavaScript、Python 等主流高级语言可接受的性能而执行的大量性能剖析与即时编译（JIT）工作。遗憾的是，当现代语言运行时被简单套用到 Serverless 计算中时，这些工作都会随工作节点被逐出而丢失。检查点—恢复方法通过从初始化后拍摄的快照恢复工作节点来缓解该问题。但生产级语言运行时可能需要上千次调用才能把一个函数充分优化，这使得朴素的检查点—恢复策略收效甚微。本文提出 Pronghorn：一个快照式 Serverless 编排器，可自动监测函数性能并决定 (1) 何时是拍摄快照的恰当时机，(2) 为新工作节点选用哪份快照。Pronghorn 与底层平台和 JIT 运行时无关，因而易于集成到现有运行时与工作节点部署环境（容器、虚拟机等）中。在一组具有代表性的 Serverless 基准上，与最先进的检查点策略相比，Pronghorn 在 13 个基准中的 9 个上带来端到端中位时延 37.2% 的改善（时延降低 20%–58%）。

## 英文关键词

Serverless Computing; Checkpoint-Restore; Just-in-Time Compilation; Cold Start; Snapshot

## 中文关键词

Serverless 计算；检查点恢复；即时编译；冷启动；快照

> 原论文未提供 Keywords 字段，以上 5 个关键词依摘要内容选取。

[返回 Session D](index.md) · [EuroSys 2024 主页](../index.md)
