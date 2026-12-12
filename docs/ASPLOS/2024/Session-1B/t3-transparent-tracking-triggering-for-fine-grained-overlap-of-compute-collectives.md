---
title: "T3: Transparent Tracking & Triggering for Fine-grained Overlap of Compute & Collectives"
description: "ASPLOS 2024 · Session 1B · T3：通过透明跟踪与触发实现计算与集合通信的细粒度重叠"
tags:
  - "ASPLOS2024"
  - "Distributed Machine Learning"
  - "Collective Communication"
  - "Transformers"
---

# T3: Transparent Tracking & Triggering for Fine-grained Overlap of Compute & Collectives

**中文标题：** T3：通过透明跟踪与触发实现计算与集合通信的细粒度重叠

**所属 Session：** [Session 1B](index.md) · [ASPLOS 2024](../index.md)

**作者：** Suchita Pati, Shaizeen Aga, Mahzabeen Islam, Nuwan Jayasena, Matthew D. Sinclair

**来源：** ASPLOS 2024 第 2 卷，pp. 1146–1164；[DOI](https://doi.org/10.1145/3620665.3640410)

## 英文摘要

Large Language Models increasingly rely on distributed techniques for their training and inference. These techniques require communication across devices which can reduce scaling efficiency as the number of devices increases. While some distributed techniques can overlap, and thus, hide this communication with independent computations, techniques such as Tensor Parallelism (TP) inherently serialize communication with model execution. One approach to hide this serialized communication is to interleave it with the producer operation (of the communicated data) in a finegrained manner. However, this fine-grained interleaving of communication and computation in software can be difficult. Furthermore, as with any concurrent execution, it requires compute and memory resources to be shared between computation and communication, causing resource contention that reduces overlapping efficacy. To overcome these challenges, we propose T3 which applies hardware-software co-design to transparently overlap serialized communication while minimizing resource contention with compute. T3 transparently fuses producer operations with the subsequent communication via a simple configuration of the producer’s output address space and requires minor software changes. At the hardware level, T3 adds a lightweight track and trigger mechanism to orchestrate the producer’s compute, and communication. It further uses compute-enhanced memories for communication’s attendant compute. As a result, T3 reduces resource contention, GPU GEMM-1 GEMM-2 Track local/remote stores …. …. DMA Communication-1 Communication-2 Time GPU GEMM-1 Communication-1 (a) Baseline (b) Proposal: T3 collectives Track + trigger Idle Figure 1. T3 overview. and efficiently overlaps serialized communication with computation. For important Transformer models like T-NLG, T3 speeds up communication-heavy sublayers by 30% geomean (max 47%) and reduces data movement by 22% geomean (max 36%). Furthermore, T3’s benefits persist as models scale: geomean 29% for sublayers in ∼500-billion parameter models, PALM and MT-NLG.

## 中文摘要

大语言模型越来越依赖分布式技术进行训练和推理。这些技术需要跨设备通信，而随着设备数量增加，这会降低扩展效率。虽然某些分布式技术能够重叠、从而用独立计算隐藏这些通信，但张量并行（TP）等技术本质上使通信与模型执行串行化。隐藏这种串行通信的一种方法是将其与（被通信数据的）生产者操作以细粒度方式交织。然而，在软件中实现通信与计算的这种细粒度交织可能很困难。此外，与任何并发执行一样，它需要计算和内存资源在计算与通信之间共享，造成资源争用，从而降低重叠效果。为克服这些挑战，我们提出 T3，它应用软硬件协同设计，在最小化与计算资源争用的同时透明地重叠串行通信。T3 通过简单地配置生产者的输出地址空间，将生产者操作与随后的通信透明融合，并且只需少量软件改动。在硬件层面，T3 增加了一个轻量级的跟踪与触发机制来编排生产者的计算与通信。它还使用计算增强型内存来承担通信的伴随计算。因此，T3 减少了资源争用，并高效地将串行通信与计算重叠。对于 T-NLG 等重要的 Transformer 模型，T3 将通信密集的子层提速 30% 几何平均（最高 47%），并将数据移动减少 22% 几何平均（最高 36%）。此外，T3 的收益随着模型规模扩大而持续存在：对于约 5000 亿参数的模型 PALM 和 MT-NLG 中的子层，几何平均为 29%。

## 英文关键词

Distributed Machine Learning ; Collective Communication ; Transformers ; GPUs ; Fusion ; Fine-grained Overlap ; Near-memory Computing

## 中文关键词

分布式机器学习；集合通信；Transformer；GPU；融合；细粒度重叠；近存计算

[返回 Session 1B](index.md) · [ASPLOS 2024 主页](../index.md)