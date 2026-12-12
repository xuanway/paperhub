---
title: "sIOPMP: Scalable and Efficient I/O Protection for TEEs"
description: "ASPLOS 2024 · Session 10D · sIOPMP：面向 TEE 的可扩展高效 I/O 保护"
tags:
  - "ASPLOS2024"
  - "Trusted Execution Environment"
  - "I/O isolation"
  - "physical memory protection"
---

# sIOPMP: Scalable and Efficient I/O Protection for TEEs

**中文标题：** sIOPMP：面向 TEE 的可扩展高效 I/O 保护

**所属 Session：** [Session 10D](index.md) · [ASPLOS 2024](../index.md)

**作者：** Erhu Feng, Dahu Feng, Dong Du, Yubin Xia, Wenbin Zheng, Siqi Zhao, Haibo Chen

**来源：** ASPLOS 2024 第 2 卷，pp. 1061–1076；[DOI](https://doi.org/10.1145/3620665.3640378)

## 英文摘要

Trusted Execution Environments (TEEs), like Intel SGX/TDX, AMD SEV-SNP, ARM TrustZone/CCA, have been widely adopted in prevailing architectures. However, these TEEs typically do not consider I/O isolation (e.g., defending against malicious DMA requests) as a first-class citizen, which may degrade the I/O performance. Traditional methods like using IOMMU or software I/O can degrade throughput by at least 20% for I/O intensive workloads. The main reason is that the isolation requirements for I/O devices differ from CPU ones. This paper proposes a novel I/O isolation mechanism for TEEs, named sIOPMP (scalable I/O Physical Memory Protection), with three key features. First, we design a Multi-stage-Tree-based checker, supporting more than 1,000 hardware regions. Second, we classify the devices into hot and cold, and support unlimited devices with the mountable entry. Third, we propose a remapping mechanism to switch devices between hot and cold status for dynamic I/O workloads. Evaluation results show that sIOPMP introduces only negligible performance overhead for both benchmarks and real-world workloads, and improves 20% ∼ 38% network throughput compared with IOMMU-based mechanisms or software I/O adopted in TEEs.

## 中文摘要

诸如 Intel SGX/TDX、AMD SEV-SNP、ARM TrustZone/CCA 之类的可信执行环境（TEE）已在主流架构中被广泛采用。然而，这些 TEE 通常并未把 I/O 隔离（例如防御恶意 DMA 请求）当作一等公民，这可能降低 I/O 性能。使用 IOMMU 或软件 I/O 之类的传统方法，对 I/O 密集型工作负载至少会使吞吐下降 20%。主要原因是 I/O 设备的隔离需求与 CPU 的不同。本文提出一种面向 TEE 的新型 I/O 隔离机制，名为 sIOPMP（scalable I/O Physical Memory Protection，可扩展的 I/O 物理内存保护），具有三项关键特性。第一，我们设计了基于多级树（Multi-stage-Tree）的检查器，支持超过 1,000 个硬件区域。第二，我们把设备分为热设备与冷设备，并通过可挂载条目支持无限数量的设备。第三，我们提出一种重映射机制，为动态 I/O 工作负载在热、冷状态之间切换设备。评估结果表明，sIOPMP 对基准测试与真实工作负载引入的性能开销均可忽略，并且相比 TEE 中采用的基于 IOMMU 的机制或软件 I/O，提升了 20%～38% 的网络吞吐。

## 英文关键词

Trusted Execution Environment ; I/O isolation ; physical memory protection ; IOMMU ; DMA

## 中文关键词

可信执行环境；I/O 隔离；物理内存保护；IOMMU；DMA

[返回 Session 10D](index.md) · [ASPLOS 2024 主页](../index.md)