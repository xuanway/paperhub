---
title: "Partitioned Scheduling and Parallelism Assignment for Real-Time DNN Inference Tasks on Multi-TPU"
description: "DAC 2024 · Getting Real in Real-Time · 多 TPU 上实时 DNN 推理任务的划分式调度与并行度分配"
tags:
  - "DAC2024"
  - "Edge Tensor Processing Units"
  - "Partitioned scheduling"
  - "Parallelism assignment"
---

# Partitioned Scheduling and Parallelism Assignment for Real-Time DNN Inference Tasks on Multi-TPU

**中文标题：** 多 TPU 上实时 DNN 推理任务的划分式调度与并行度分配

**所属 Session：** [Getting Real in Real-Time](index.md) · [DAC 2024](../index.md)

**作者：** Binqi Sun, Tomasz Kloda, Chu-ge Wu, Marco Caccamo

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a333；[DOI](https://doi.org/10.1145/3649329.3655979)

## 英文摘要

Pipelining on Edge Tensor Processing Units (TPUs) optimizes the deep neural network (DNN) inference by breaking it down into multiple stages processed concurrently on multiple accelerators. Such DNN inference tasks can be modeled as sporadic non-preemptive gangs with execution times that vary with their parallelism levels. This paper proposes a strict partitioning strategy for deploying DNN inferences in real-time systems. The strategy determines tasks' parallelism levels and assigns tasks to disjoint processor partitions. Configuring the tasks in the same partition with a uniform parallelism level avoids scheduling anomalies and enables schedulability verification using well-understood uniprocessor analyses. Evaluation using real-world Edge TPU benchmarks demonstrated that the proposed method achieves a higher schedulability ratio than state-of-the-art gang scheduling techniques.

## 中文摘要

在边缘张量处理单元（TPU）上进行流水线化，通过将深度神经网络（DNN）推理分解为多个阶段并在多个加速器上并发处理，从而优化其性能。此类 DNN 推理任务可建模为稀疏非抢占式任务组（gang），其执行时间随并行度水平而变化。本文提出一种严格的划分策略，用于在实时系统中部署 DNN 推理。该策略决定任务的并行度水平，并将任务分配到互不相交的处理器分区。将同一分区内的任务配置为统一的并行度水平，可避免调度异常，并利用成熟的单处理器分析实现可调度性验证。使用真实边缘 TPU 基准的评估表明，所提方法取得了比最先进的 gang 调度技术更高的可调度率。

## 英文关键词

Edge Tensor Processing Units ; Partitioned scheduling ; Parallelism assignment ; Gang scheduling ; Schedulability analysis

## 中文关键词

边缘张量处理单元（TPU）；划分式调度；并行度分配；任务组（gang）调度；可调度性分析

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
