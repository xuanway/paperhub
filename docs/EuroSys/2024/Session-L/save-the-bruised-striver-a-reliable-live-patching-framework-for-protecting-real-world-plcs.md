---
title: "Save the Bruised Striver: A Reliable Live Patching Framework for Protecting Real-World PLCs"
description: "EuroSys 2024 · Session L · 拯救受伤的奋斗者：一个用于保护真实世界 PLC 的可靠在线补丁框架"
tags:
  - "EuroSys2024"
  - "Live Patching"
  - "Firmware Security"
  - "Programmable Logic Controller"
---

# Save the Bruised Striver: A Reliable Live Patching Framework for Protecting Real-World PLCs

**中文标题：** 拯救受伤的奋斗者：一个用于保护真实世界 PLC 的可靠在线补丁框架

**所属 Session：** [Session L](index.md) · [EuroSys 2024](../index.md)

**作者：** Ming Zhou（School of Cyber Science and Engineering, Nanjing University of Science and Technology）；Haining Wang（Virginia Tech）；Ke Li（NARI Group Corporation State Grid Electric Power Research Institute）；Hongsong Zhu, Limin Sun（School of Cyber Security, University of Chinese Academy of Sciences, Institute of Information Engineering, CAS）

**来源：** EuroSys 2024，pp. 1192–1207；[DOI](https://doi.org/10.1145/3627703.3650068)

## 英文摘要

Industrial Control Systems (ICS), particularly programmable logic controllers (PLCs) responsible for managing underlying physical in fr as tr uc tures, often operate for extended periods without interruption. Thus, it is challenging to patch security vulnerabilities of ICS in a timely manner after disclosure because it often necessitates waiting for a rare downtime window. While live patching has been introduced to avoid downtime and maintenance costs, conventional live patching methods are not viable for closed-source PLCs. Without the source code, it is difficult to understand the system behaviors and determine binary patch equivalence. To address these challenges, we present a Reliable Live Patching framework called RLPatch for applying live patches to third-party binary without source code. We design RLPatch to capture real-time conditions and dynamic behaviors of PLCs, which enables DevOps engineers to identify major non-recoverable fault (MNRF) vulnerabilities and generate hot patches. The core of RLPatch is an update agent that inserts breakpoints over the original MNRF code and then directs execution to the patches. To ensure system reliability, we use the unique constraints of PLCs to integrate the update processes with the scan cycle. We leverage RLPatch to patch 20 real vulnerabilities in three widely used Rockwell PLCs. We evaluate RLPatch in a real-world gas pipeline, demonstrating its reliability and effectiveness in practice.

## 中文摘要

工业控制系统（ICS），特别是负责管理底层物理基础设施的可编程逻辑控制器（PLC），常常需要长时间不间断地运行。因此，在漏洞披露之后及时修复 ICS 的安全漏洞十分困难，因为这往往需要等待一个罕见的停机窗口。尽管在线补丁已被引入以避免停机与维护成本，但传统的在线补丁方法对于闭源 PLC 并不可行。在没有源代码的情况下，很难理解系统的行为并判定二进制补丁的等价性。为应对这些挑战，我们提出一个名为 RLPatch 的可靠在线补丁框架，用于对没有源代码的第三方二进制施打在线补丁。我们将 RLPatch 设计为能够捕获 PLC 的实时状态与动态行为，从而让 DevOps 工程师能够识别重大不可恢复故障（MNRF）类漏洞并生成热补丁。RLPatch 的核心是一个更新代理，它在原始 MNRF 代码上插入断点，然后把执行引导到补丁上。为确保系统可靠性，我们利用 PLC 特有的约束，将更新过程与扫描周期集成起来。我们使用 RLPatch 为三种广泛使用的 Rockwell PLC 中的 20 个真实漏洞打了补丁。我们在真实的天然气管道场景中评估 RLPatch，证明了它在实践中的可靠性与有效性。

## 英文关键词

Live Patching; Firmware Security; Programmable Logic Controller; Binary Patch; Vulnerability Analysis

## 中文关键词

在线补丁；固件安全；可编程逻辑控制器；二进制补丁；漏洞分析

[返回 Session L](index.md) · [EuroSys 2024 主页](../index.md)
