---
title: "AttAcc! Unleashing the Power of PIM for Batched Transformer-based Generative Model Inference"
description: "ASPLOS 2024 · Session 6B · AttAcc！释放 PIM 在批量 Transformer 生成式模型推理中的威力"
tags:
  - "ASPLOS2024"
  - "Processing-in-Memory"
  - "Transformer-based Generative Model"
  - "DRAM"
---

# AttAcc! Unleashing the Power of PIM for Batched Transformer-based Generative Model Inference

**中文标题：** AttAcc！释放 PIM 在批量 Transformer 生成式模型推理中的威力

**所属 Session：** [Session 6B](index.md) · [ASPLOS 2024](../index.md)

**作者：** Jaehyun Park, Jaewan Choi, Kwanhee Kyung, Michael Jaemin Kim, Yongsuk Kwon, Nam Sung Kim, Jung Ho Ahn

**来源：** ASPLOS 2024 第 2 卷，pp. 103–119；[DOI](https://doi.org/10.1145/3620665.3640422)

## 英文摘要

The Transformer-based generative model (TbGM), comprising summarization (Sum) and generation (Gen) stages, has demonstrated unprecedented generative performance across a wide range of applications. However, it also demands immense amounts of compute and memory resources. Especially, the Gen stages, consisting of the attention and fully-connected (FC) layers, dominate the overall execution time. Meanwhile, we reveal that the conventional system with GPUs used for TbGM inference cannot efficiently execute the attention layer, even with batching, due to various constraints. To address this inefficiency, we first propose AttAcc, a processing-in-memory (PIM) architecture for efficient execution of the attention layer. Subsequently, for the end-to-end acceleration of TbGM inference, we propose a novel heterogeneous system architecture and optimizations that strategically use xPU and PIM together. It leverages the high memory bandwidth of AttAcc for the attention layer and the powerful compute capability of the conventional system for the FC layer. Lastly, we demonstrate that our GPU-PIM system outperforms the conventional system with the same memory capacity, improving performance and energy efficiency of running a 175B TbGM by up to 2.81× and 2.67×, respectively.

## 中文摘要

由摘要（Sum）与生成（Gen）两个阶段构成的 Transformer 生成式模型（TbGM）已在广泛的应用中展现出前所未有的生成性能。然而，它也要求巨大的计算与内存资源。特别是，由注意力层与全连接（FC）层构成的 Gen 阶段主导了整体执行时间。同时，我们发现，用于 TbGM 推理的使用 GPU 的常规系统即使采用批处理，也因种种限制而无法高效执行注意力层。为解决这一低效问题，我们首先提出 AttAcc，一种用于高效执行注意力层的存内处理（PIM）架构。随后，为端到端地加速 TbGM 推理，我们提出一种新颖的异构系统架构与优化，策略性地将 xPU 与 PIM 结合使用。它利用 AttAcc 的高内存带宽处理注意力层，并利用常规系统强大的计算能力处理 FC 层。最后，我们证明，在相同内存容量下，我们的 GPU-PIM 系统优于常规系统，运行 175B 的 TbGM 时性能与能效分别最高提升 2.81× 与 2.67×。

## 英文关键词

Processing-in-Memory ; Transformer-based Generative Model ; DRAM

## 中文关键词

存内处理；Transformer 生成式模型；DRAM

[返回 Session 6B](index.md) · [ASPLOS 2024 主页](../index.md)