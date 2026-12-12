---
title: "NeuPIMs: NPU-PIM Heterogeneous Acceleration for Batched LLM Inferencing"
description: "ASPLOS 2024 · Session 6B · NeuPIMs：面向批量 LLM 推理的 NPU-PIM 异构加速"
tags:
  - "ASPLOS2024"
  - "Processing-in-memory (PIM)"
  - "Neural processing unit (NPU)"
  - "Heterogeneous system"
---

# NeuPIMs: NPU-PIM Heterogeneous Acceleration for Batched LLM Inferencing

**中文标题：** NeuPIMs：面向批量 LLM 推理的 NPU-PIM 异构加速

**所属 Session：** [Session 6B](index.md) · [ASPLOS 2024](../index.md)

**作者：** Guseul Heo, Sangyeop Lee, Jaehong Cho, Hyunmin Choi, Sanghyeon Lee, Hyungkyu Ham, Gwangsun Kim, Divya Mahajan, Jongse Park

**来源：** ASPLOS 2024 第 3 卷，pp. 722–737；[DOI](https://doi.org/10.1145/3620666.3651380)

## 英文摘要

Modern transformer-based Large Language Models (LLMs) are constructed with a series of decoder blocks. Each block comprises three key components: (1) QKV generation, (2) multi-head attention, and (3) feed-forward networks. In batched processing, QKV generation and feed-forward networks involve compute-intensive matrix-matrix multiplications (GEMM), while multi-head attention requires bandwidth-heavy matrix-vector multiplications (GEMV). Machine learning accelerators like TPUs or NPUs are proficient in handling GEMM but are less efficient for GEMV computations. Conversely, Processing-in-Memory (PIM) technology is tailored for efficient GEMV computation, while it lacks the computational power to handle GEMM effectively. Inspired by this insight, we propose NeuPIMs, a heterogeneous acceleration system that jointly exploits a conventional GEMM-focused NPU and GEMV-optimized PIM devices. The main challenge in efficiently integrating NPU and PIM lies in enabling concurrent operations on both platforms, each addressing a specific kernel type. First, existing PIMs typically operate in a “blocked” mode, allowing only either NPU or PIM to be active at any given time. Second, the inherent dependencies between GEMM and GEMV in LLMs restrict their parallel processing. To tackle these challenges, NeuPIMs is equipped with dual row buffers in each bank, facilitating the simultaneous management of memory read/write operations and PIM commands. Further, NeuPIMs employs a runtime sub-batch interleaving technique to maximize concurrent execution, leveraging batch parallelism to allow two independent sub-batches to be pipelined within a single NeuPIMs device. Our evaluation demonstrates that compared to GPU-only, NPU-only, and a naïve NPU+PIM integrated acceleration approaches, NeuPIMs achieves 3×, 2.4× and 1.6× throughput improvement, respectively.

## 中文摘要

现代基于 Transformer 的大语言模型（LLM）由一系列解码块构成。每个块包含三个关键部分：（1）QKV 生成，（2）多头注意力，（3）前馈网络。在批处理中，QKV 生成与前馈网络涉及计算密集的矩阵-矩阵乘法（GEMM），而多头注意力需要带宽密集的矩阵-向量乘法（GEMV）。TPU 或 NPU 等机器学习加速器擅长处理 GEMM，但对 GEMV 计算效率较低。相反，存内处理（PIM）技术专为高效的 GEMV 计算而设计，却缺乏有效处理 GEMM 的计算能力。受此洞见启发，我们提出 NeuPIMs，一个异构加速系统，它联合利用以 GEMM 为主的常规 NPU 与针对 GEMV 优化的 PIM 器件。高效集成 NPU 与 PIM 的主要挑战在于让两个平台各自处理特定类型的内核时能够并发运行。首先，现有 PIM 通常以“阻塞”模式运行，任一时刻只允许 NPU 或 PIM 其中之一处于活跃状态。其次，LLM 中 GEMM 与 GEMV 之间固有的依赖关系限制了它们的并行处理。为应对这些挑战，NeuPIMs 在每个 bank 中配备双行缓冲区，便于同时管理内存读/写操作与 PIM 命令。此外，NeuPIMs 采用运行时子批交错技术以最大化并发执行，利用批并行性使两个独立的子批在单个 NeuPIMs 器件内流水执行。我们的评估表明，与仅用 GPU、仅用 NPU 以及朴素 NPU+PIM 集成加速方案相比，NeuPIMs 的吞吐量分别提升 3×、2.4× 与 1.6×。

## 英文关键词

Processing-in-memory (PIM) ; Neural processing unit (NPU) ; Heterogeneous system ; Large language model (LLM) ; Inference serving ; Transformer-based generative model (GPT)

## 中文关键词

存内处理（PIM）；神经网络处理单元（NPU）；异构系统；大语言模型（LLM）；推理服务；Transformer 生成式模型（GPT）

[返回 Session 6B](index.md) · [ASPLOS 2024 主页](../index.md)