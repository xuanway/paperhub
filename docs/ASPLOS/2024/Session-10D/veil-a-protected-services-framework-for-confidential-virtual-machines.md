---
title: "Veil: A Protected Services Framework for Confidential Virtual Machines"
description: "ASPLOS 2024 · Session 10D · Veil：面向机密虚拟机的受保护服务框架"
tags:
  - "ASPLOS2024"
  - "confidential virtual machines"
  - "AMD SEV"
  - "virtual machine privilege levels"
---

# Veil: A Protected Services Framework for Confidential Virtual Machines

**中文标题：** Veil：面向机密虚拟机的受保护服务框架

**所属 Session：** [Session 10D](index.md) · [ASPLOS 2024](../index.md)

**作者：** Adil Ahmad, Botong Ou, Congyu Liu, Xiaokuan Zhang, Pedro Fonseca

**来源：** ASPLOS 2024 第 4 卷，pp. 378–393；[DOI](https://doi.org/10.1145/3623278.3624763)

## 英文摘要

Confidential virtual machines (CVMs) enabled by AMD SEV provide a protected environment for sensitive computations on an untrusted cloud. Unfortunately, CVMs are typically deployed with huge and vulnerable operating system kernels, exposing the CVMs to attacks that exploit kernel vulnerabilities. Veil is a versatile CVM framework that efficiently protects critical system services like shielding sensitive programs, which cannot be entrusted to the buggy kernel. Veil leverages a new hardware primitive, virtual machine privilege levels (VMPL), to install a privileged security monitor inside the CVM. We overcome several challenges in designing Veil, including (a) creating unlimited secure domains with a limited number of VMPLs, (b) establishing resource-efficient domain switches, and (c) maintaining commodity kernel backwards-compatibility with only minor changes. Our evaluation shows that Veil incurs no discernible performance slowdown during normal CVM execution while incurring a modest overhead (2 − 64%) when running its protected services across real-world use cases.

## 中文摘要

由 AMD SEV 支持的机密虚拟机（CVM）在不可信云上为敏感计算提供了受保护的环境。不幸的是，CVM 通常被部署以庞大而脆弱的操作系统内核，使 CVM 暴露在利用内核漏洞的攻击之下。Veil 是一个多用途的 CVM 框架，能够高效地保护关键系统服务，例如屏蔽敏感程序——这些程序不能托付给存在缺陷的内核。Veil 利用一种新的硬件原语——虚拟机特权级（virtual machine privilege levels，VMPL），在 CVM 内部安装一个有特权的安全监控器（security monitor）。我们克服了设计 Veil 时的若干挑战，包括（a）用有限数量的 VMPL 创建无限的安全域，（b）建立资源高效的域切换，以及（c）仅以少量改动保持商用内核的后向兼容性。我们的评估表明，Veil 在正常 CVM 执行期间没有可察觉的性能下降，而在跨真实世界用例运行其受保护服务时只引入适度开销（2−64%）。

## 英文关键词

confidential virtual machines ; AMD SEV ; virtual machine privilege levels ; security monitor ; kernel vulnerabilities

## 中文关键词

机密虚拟机；AMD SEV；虚拟机特权级；安全监控器；内核漏洞

[返回 Session 10D](index.md) · [ASPLOS 2024 主页](../index.md)