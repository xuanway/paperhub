---
title: "StreamBox: A Lightweight GPU SandBox for Serverless Inference Workflow"
description: "ATC 2024 · Cloud Computing · StreamBox：面向无服务器推理工作流的轻量级 GPU 沙箱"
tags:
  - "ATC2024"
  - "serverless inference workflow"
  - "GPU sandbox"
  - "CUDA context"
---

# StreamBox: A Lightweight GPU SandBox for Serverless Inference Workflow

**中文标题：** StreamBox：面向无服务器推理工作流的轻量级 GPU 沙箱

**所属 Session：** [Cloud Computing](index.md) · [ATC 2024](../index.md)

**作者：** Hao Wu, Yue Yu, Junxiao Deng, Shadi Ibrahim, Song Wu, Hao Fan, Ziyue Cheng, Hai Jin

**来源：** ATC 2024，pp. 59–74；[官方页面](https://www.usenix.org/conference/atc24/presentation/wu-hao)

## 英文摘要

The dynamic workload and latency sensitivity of DNN inference drive a trend toward exploiting serverless computing for scalable DNN inference serving. Usually, GPUs are spatially partitioned to serve multiple co-located functions. However, existing serverless inference systems isolate functions in separate monolithic GPU runtimes (e.g., CUDA context), which is too heavy for short-lived and fine-grained functions, leading to a high startup latency, a large memory footprint, and expensive inter-function communication. In this paper, we present StreamBox, a new lightweight GPU sandbox for serverless inference workflow. StreamBox unleashes the potential of streams and efficiently realizes them for serverless inference by implementing fine-grain and auto-scaling memory management, allowing transparent and efficient intra-GPU communication across functions, and enabling PCIe bandwidth sharing among concurrent streams. Our evaluations over real-world workloads show that StreamBox reduces the GPU memory footprint by up to 82% and improves throughput by 6.7X compared to state-of-the-art serverless inference systems.

## 中文摘要

DNN 推理的动态工作负载与延迟敏感性推动了一种趋势：利用无服务器计算来实现可扩展的 DNN 推理服务。通常，GPU 被空间划分以服务多个共置的函数。然而，现有的无服务器推理系统将函数隔离在各自独立的单体式 GPU 运行时（例如 CUDA 上下文）中，这对于生命周期短、粒度细的函数来说过于沉重，导致启动延迟高、内存占用大以及函数间通信开销昂贵。本文提出 StreamBox，一种面向无服务器推理工作流的全新轻量级 GPU 沙箱。StreamBox 释放了流（stream）的潜力，并通过实现细粒度且可自动伸缩的内存管理、允许跨函数进行透明且高效的 GPU 内通信、以及在并发流之间共享 PCIe 带宽，为无服务器推理高效地将其落地。我们在真实工作负载上的评估表明，与当前最先进的无服务器推理系统相比，StreamBox 将 GPU 内存占用最多降低 82%，并将吞吐量提升 6.7X。

## 英文关键词

serverless inference workflow ; GPU sandbox ; CUDA context ; GPU memory footprint ; PCIe bandwidth sharing

## 中文关键词

无服务器推理工作流；GPU 沙箱；CUDA 上下文；GPU 内存占用；PCIe 带宽共享

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
