---
title: "HyperTEE: A Decoupled TEE Architecture with Secure Enclave Management"
description: "MICRO 2024 · Session 1C · HyperTEE：具备安全飞地管理的解耦 TEE 架构"
tags:
  - "MICRO2024"
  - "Trusted Execution Environment"
  - "Enclave Management"
  - "Side-Channel Defense"
---

# HyperTEE: A Decoupled TEE Architecture with Secure Enclave Management

**中文标题：** HyperTEE：具备安全飞地管理的解耦 TEE 架构

**所属 Session：** [Session 1C](index.md) · [MICRO 2024](../index.md)

**作者：** Yunkai Bai, Peinan Li, Yubiao Huang, Michael C. Huang, Shijun Zhao, Lutan Zhao, Fengwei Zhang, Dan Meng, Rui Hou

**来源：** MICRO 2024，pp. 105–120；[DOI](https://doi.org/10.1109/MICRO61859.2024.00018)

## 英文摘要

Trusted Execution Environment (TEE) architectures have been deployed in various commercial processors to provide secure environments for confidential programs and data. However, as a relatively new feature against security threats, existing designs still face a number of problems. Exploiting the management vulnerabilities, attackers can disclose secrets via controlled-channel or micro-architecture side-channel attacks. To address these problems, this paper proposes a novel TEE architecture, named HyperTEE. In our architecture, enclave management tasks are decoupled from the original computing subsystem to a dedicated, physically isolated Enclave Management Subsystem (EMS). A properly architected EMS prevents current management vulnerabilities and offers more secure enclave communication. We implemented the HyperTEE prototype on the FPGA platform. Experiments show that HyperTEE only introduces less than 1% area overhead, and 2.0% and 1.9% performance overhead on average for enclaves and non-enclave workloads, respectively.

## 中文摘要

可信执行环境（TEE）架构已被部署于多种商用处理器中，为机密程序与数据提供安全运行环境。然而，作为应对安全威胁的相对较新特性，现有设计仍面临若干问题。攻击者可利用管理环节的漏洞，通过受控通道（controlled-channel）或微架构侧信道攻击泄漏机密。为解决这些问题，本文提出一种新颖的 TEE 架构 HyperTEE。在该架构中，飞地管理任务从原计算子系统解耦出来，迁移至专用的、物理隔离的飞地管理子系统（Enclave Management Subsystem，EMS）。经过妥善架构设计的 EMS 能够消除现有管理漏洞，并提供更安全的飞地通信。我们在 FPGA 平台上实现了 HyperTEE 原型。实验表明，HyperTEE 仅引入不到 1% 的面积开销，对飞地工作负载与非飞地工作负载平均分别带来 2.0% 与 1.9% 的性能开销。

## 英文关键词

trusted execution environment; enclave management; controlled-channel attack; side-channel attack; decoupled architecture

## 中文关键词

可信执行环境；飞地管理；受控通道攻击；侧信道攻击；解耦架构

[返回 Session 1C](index.md) · [MICRO 2024 主页](../index.md)
