---
title: "Serialization/Deserialization-free State Transfer in Serverless Workflows"
description: "EuroSys 2024 · Session B · 无序列化与反序列化的 Serverless 工作流状态传输"
tags:
  - "EuroSys2024"
  - "Serverless Computing"
  - "State Transfer"
  - "Remote Memory Mapping"
---

# Serialization/Deserialization-free State Transfer in Serverless Workflows

**中文标题：** 无序列化与反序列化的 Serverless 工作流状态传输

**所属 Session：** [Session B](index.md) · [EuroSys 2024](../index.md)

**作者：** Fangming Lu（Shanghai Jiao Tong University）；Xingda Wei（Shanghai Jiao Tong University, Shanghai Artificial Intelligence Laboratory）；Zhuobin Huang（University of Electronic Science and Technology of China）；Rong Chen, Mingyu Wu（Shanghai Jiao Tong University, Shanghai Artificial Intelligence Laboratory）；Haibo Chen（Shanghai Jiao Tong University）

**来源：** EuroSys 2024，pp. 132–147；[DOI](https://doi.org/10.1145/3627703.3629568)

**获奖：** EuroSys 2024 **Best Paper Award**

## 英文摘要

Serialization and deserialization play a dominant role in the state transfer time of serverless workflows, leading to substantial performance penalties during workflow execution. We identify the key reason as a lack of ability to efficiently access the (remote) memory of another function. We propose RMM, an OS primitive for remote memory map. It allows a serverless function to directly access the memory of another function, even if it is located remotely. RMM is the first to completely eliminates serialization and deserialization when transferring states between any pairs of functions in (unmodified) serverless workflows. To make remote memory map efficient and feasible, we co-design it with fast networking (RDMA), OS, language runtime, and serverless platform. Evaluations using real-world serverless workloads show that integrating RMM with Knative reduces the serverless workflow execution time on Knative by up to 2.6× and improves resource utilizations by 86.3%.

## 中文摘要

序列化与反序列化在 Serverless 工作流的状态传输时间中占据主导地位，导致工作流执行过程中出现显著的性能损失。作者指出其关键原因在于：缺乏高效访问另一个函数（远程）内存的能力。为此，本文提出 RMMAP：一种用于远程内存映射（remote memory map）的操作系统原语。它允许一个 Serverless 函数直接访问另一个函数的内存，即使该函数位于远端。在（未经修改的）Serverless 工作流中，RMMAP 首次实现了任意函数对之间传输状态时完全消除序列化与反序列化。为使远程内存映射既高效又可行，作者将其与高速网络（RDMA）、操作系统、语言运行时以及 Serverless 平台进行协同设计。基于真实 Serverless 负载的评估表明，将 RMMAP 与 Knative 集成后，Knative 上的 Serverless 工作流执行时间最高降低 2.6×，资源利用率提升 86.3%。

## 英文关键词

Serverless Computing; State Transfer; Remote Memory Mapping; RDMA; Workflow

## 中文关键词

Serverless 计算；状态传输；远程内存映射；RDMA；工作流

> 原论文未提供 Keywords 字段，以上 5 个关键词依摘要内容选取。

[返回 Session B](index.md) · [EuroSys 2024 主页](../index.md)
