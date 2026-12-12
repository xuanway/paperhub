---
title: "WASP: Workload-Aware Self-Replicating Page-Tables for NUMA Servers"
description: "ASPLOS 2024 · Session 8B · WASP：面向 NUMA 服务器的工作负载感知自复制页表"
tags:
  - "ASPLOS2024"
  - "page-table self-replication"
  - "NUMA"
  - "workload-aware"
---

# WASP: Workload-Aware Self-Replicating Page-Tables for NUMA Servers

**中文标题：** WASP：面向 NUMA 服务器的工作负载感知自复制页表

**所属 Session：** [Session 8B](index.md) · [ASPLOS 2024](../index.md)

**作者：** Hongliang Qu, Zhibin Yu

**来源：** ASPLOS 2024 第 2 卷，pp. 1233–1249；[DOI](https://doi.org/10.1145/3620665.3640369)

## 英文摘要

Recently, page-table self-replication (PTSR) has been proposed to reduce the page-table caused NUMA effect for large-memory workloads on NUMA servers. However, PTSR may improve or hurt performance of an application, depending on its characteristics and the co-located applications. This is hard for users to know, but current PTSR can only be manually enabled/disabled by users. To address this issue, we propose WASP (Workload-Aware Self-Replication) to automatically enable/disable PTSR to reduce the page-table caused NUMA effect. WASP innovates two techniques. First, it identifies a set of indicators, which are generally available on most processor architectures, to indicate if PTSR should be enabled/disabled. Second, WASP devises a hierarchical as well as gradual mechanism using these indicators to enable/disable PTSR automatically for a specific workload to reduce the page-table caused NUMA effect during its execution. We implement WASP in Linux and evaluate it on x86 and ARM NUMA servers. Experimental results show that WASP can automatically enable/disable PTSR successfully according to workload characteristics, achieving at least the same performance improvement as that obtained by manually enabling PTSR on both x86 and ARM NUMA servers.

## 中文摘要

近来，页表自复制（PTSR）被提出用于减少 NUMA 服务器上大内存工作负载由页表引起的 NUMA 效应。然而，PTSR 可能提升也可能损害应用程序的性能，这取决于该应用的特征以及同机部署的其他应用。这对用户而言很难知晓，而当前的 PTSR 只能由用户手动启用/禁用。为解决这一问题，我们提出 WASP（Workload-Aware Self-Replication），自动启用/禁用 PTSR 以减少页表引起的 NUMA 效应。WASP 创新了两项技术。首先，它确定了一组在大多数处理器架构上普遍可用的指标，用以指示是否应启用/禁用 PTSR。其次，WASP 利用这些指标设计了一种分层且渐进的机制，为特定工作负载自动启用/禁用 PTSR，以在其执行期间减少页表引起的 NUMA 效应。我们在 Linux 中实现了 WASP，并在 x86 和 ARM NUMA 服务器上对其进行评估。实验结果表明，WASP 能根据工作负载特征成功地自动启用/禁用 PTSR，在 x86 和 ARM NUMA 服务器上至少取得与手动启用 PTSR 相同的性能提升。

## 英文关键词

page-table self-replication ; NUMA ; workload-aware ; page-table ; performance indicators

## 中文关键词

页表自复制；NUMA；工作负载感知；页表；性能指标

[返回 Session 8B](index.md) · [ASPLOS 2024 主页](../index.md)