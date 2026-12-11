---
title: "sNPU: Trusted Execution Environments on Integrated NPUs"
description: "ISCA 2024 · Session 6B · sNPU：集成式 NPU 上的可信执行环境"
tags:
  - "ISCA2024"
  - "Accelerator"
  - "Security"
  - "Machine learning"
---

# sNPU: Trusted Execution Environments on Integrated NPUs

**中文标题：** sNPU：集成式 NPU 上的可信执行环境

**所属 Session：** [Session 6B](index.md) · [ISCA 2024](../index.md)

**作者：** Erhu Feng, Dahu Feng, Dong Du, Yubin Xia, Haibo Chen

**来源：** ISCA 2024，pp. 708–723；[DOI](https://doi.org/10.1109/ISCA59077.2024.00057)

## 英文摘要

Trusted execution environment (TEE) promises strong security guarantee with hardware extensions for security-sensitive tasks. Due to its numerous benefits, TEE has gained widespread adoption, and extended from CPU-only TEEs to FPGA and GPU TEE systems. However, existing TEE systems exhibit inadequate and inefficient support for an emerging (and significant) processing unit, NPU. For instance, commercial TEE systems resort to coarse-grained and static protection approaches for NPUs, resulting in notable performance degradation (10%– 20%), limited (or no) multitasking capabilities, and sub-optimal resource utilization. In this paper, we present a secure NPU architecture, known as sNPU, which aims to mitigate vulnerabilities inherent to the design of NPU architectures. First, sNPU proposes NPU Guarder to enhance the NPU's access control. Second, sNPU defines new attack surfaces leveraging in-NPU structures like scratchpad and NoC, and designs NPU Isolator to guarantee the isolation of scratchpad and NoC routing. Third, our system introduces a trusted software module called NPU Monitor to minimize the software TCB. Our prototype, evaluated on FPGA, demonstrates that sNPU significantly mitigates the run-time costs associated with security checking (from upto 20% to 0%) while incurring less than 1% resource costs.

## 中文摘要

可信执行环境（trusted execution environment, TEE）借助硬件扩展为安全敏感任务提供强有力的安全保障。凭借诸多优势，TEE 已获得广泛部署，并从仅面向 CPU 的 TEE 扩展到 FPGA 与 GPU 的 TEE 系统。然而，现有 TEE 系统对一种新兴且重要的处理单元——NPU——的支持既不充分也不高效。例如，商用 TEE 系统对 NPU 采用粗粒度且静态的保护方式，导致显著的性能下降（10%–20%）、多任务能力受限（甚至缺失）以及资源利用率次优。本文提出一种安全的 NPU 架构 sNPU，旨在缓解 NPU 体系结构设计中固有的脆弱性。首先，sNPU 提出 NPU Guarder 以增强 NPU 的访问控制。其次，sNPU 利用便签式存储器（scratchpad）与片上网络（NoC）等 NPU 内部结构定义了新的攻击面，并设计 NPU Isolator 以保证 scratchpad 与 NoC 路由的隔离。第三，我们的系统引入一个名为 NPU Monitor 的可信软件模块，以最小化软件可信计算基（TCB）。在 FPGA 上评估的原型表明，sNPU 显著降低了安全检查带来的运行时开销（从最高 20% 降至 0%），同时仅引入不到 1% 的资源开销。

## 英文关键词

Accelerator; Security; Machine learning

## 中文关键词

加速器；安全；机器学习

[返回 Session 6B](index.md) · [ISCA 2024 主页](../index.md)
