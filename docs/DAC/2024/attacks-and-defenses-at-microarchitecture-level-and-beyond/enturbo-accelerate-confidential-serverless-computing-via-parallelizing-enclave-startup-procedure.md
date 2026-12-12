---
title: "EnTurbo: Accelerate Confidential Serverless Computing via Parallelizing Enclave Startup Procedure"
description: "DAC 2024 · Attacks and Defenses at Microarchitecture Level and Beyond · EnTurbo：通过并行化飞地启动流程加速机密无服务器计算"
tags:
  - "DAC2024"
  - "Trusted Execution Environment"
  - "Enclave Startup"
  - "Confidential Serverless Computing"
---

# EnTurbo: Accelerate Confidential Serverless Computing via Parallelizing Enclave Startup Procedure

**中文标题：** EnTurbo：通过并行化飞地启动流程加速机密无服务器计算

**所属 Session：** [Attacks and Defenses at Microarchitecture Level and Beyond](index.md) · [DAC 2024](../index.md)

**作者：** Yifan Zhu, Peinan Li, Yunkai Bai, Yubiao Huang, Shiwen Wang, Xingbin Wang, Dan Meng, Rui Hou

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a2；[DOI](https://doi.org/10.1145/3649329.3658492)

## 英文摘要

Serverless computing has gained widespread attention, and Trusted Execution Environments (TEEs) are well-suited for safeguarding user privacy. However, the additional startup procedure introduced by TEEs imposes considerable performance overhead on confidential serverless workloads. This paper introduces a novel parallelized enclave startup design, EnTurbo, which eliminates the integrity dependence of the enclave startup procedure, accelerating it while ensuring its security. Additionally, EnTurbo parallelizes the measurement procedure, enabling multi-thread measurement for acceleration with provable security. We evaluate EnTurbo by running confidential serverless workloads on SGX simulation mode. Results show that EnTurbo effectively speeds up enclave serverless by 1.42x-6.48x (SGXv1) and 1.33x-3.76x (SGXv2).

## 中文摘要

无服务器计算（serverless computing）已获得广泛关注，而可信执行环境（Trusted Execution Environments，TEEs）非常适合保护用户隐私。然而，TEE 所引入的额外启动流程给机密无服务器工作负载带来了可观的性能开销。本文提出一种新颖的并行化飞地（enclave）启动设计 EnTurbo，它消除了飞地启动流程中的完整性依赖，在确保安全性的同时加速该流程。此外，EnTurbo 将度量（measurement）流程并行化，在具备可证明安全性的前提下实现多线程度量以加速。我们通过在 SGX 仿真模式下运行机密无服务器工作负载来评估 EnTurbo。结果表明，EnTurbo 有效将飞地无服务器工作负载加速了 1.42x-6.48x（SGXv1）与 1.33x-3.76x（SGXv2）。

## 英文关键词

Trusted Execution Environment ; Enclave Startup ; Confidential Serverless Computing ; Parallelized Measurement ; SGX

## 中文关键词

可信执行环境；飞地启动；机密无服务器计算；并行化度量；SGX

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
