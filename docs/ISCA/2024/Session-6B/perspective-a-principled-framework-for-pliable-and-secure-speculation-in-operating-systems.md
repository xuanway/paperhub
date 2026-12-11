---
title: "Perspective: A Principled Framework for Pliable and Secure Speculation in Operating Systems"
description: "ISCA 2024 · Session 6B · Perspective：面向操作系统中灵活且安全的推测执行的原理化框架"
tags:
  - "ISCA2024"
  - "Operating Systems"
  - "Security"
  - "Speculative Execution"
---

# Perspective: A Principled Framework for Pliable and Secure Speculation in Operating Systems

**中文标题：** Perspective：面向操作系统中灵活且安全的推测执行的原理化框架

**所属 Session：** [Session 6B](index.md) · [ISCA 2024](../index.md)

**作者：** Tae Hoon Kim, David Rudo, Kaiyang Zhao, Zirui Neil Zhao, Dimitrios Skarlatos

**来源：** ISCA 2024，pp. 739–755；[DOI](https://doi.org/10.1109/ISCA59077.2024.00059)

## 英文摘要

Transient execution attacks present an unprecedented threat to computing systems. Protecting the operating system (OS) is exceptionally challenging because a transient execution gadget in the OS can potentially leak the entire memory. In this work, we propose Perspective, a principled framework for building pliable and secure speculative execution defenses for the OS. Perspective offers a pliable interface that allows the OS to communicate its security requirements to hardware defenses, enabling tailored protection against transient execution attacks with little performance overhead. The design of Perspective is driven by a taxonomy of transient execution attacks in the OS kernel: (i) active transient execution attacks, where the attacker process exploits its own kernel thread to speculatively execute a transient execution gadget in the kernel, and (ii) passive transient execution attacks, where the attacker coerces the victim process's kernel thread to execute a transient execution gadget. Based on the taxonomy, Perspective introduces Data Speculation Views (DSVs) and Instruction Speculation Views (ISVs), to mitigate active and passive attacks, respectively. DSVs define the ownership of kernel data by a given execution context and block any speculative access to data outside the DSV. ISVs define the set of kernel functions that can be speculatively executed by a given execution context. Any transmitter instructions—whose execution could leak secrets, such as load instructions—that belong to kernel functions outside the ISVs are blocked from speculative execution. ISVs open up new opportunities of (i) swiftly patching gadgets in the OS, (ii) reducing the surface of passive attacks, and (iii) speeding up the process of auditing transient execution gadgets in the OS. We build Perspective's software components in the Linux kernel and model the hardware components in gem5. We evaluate the security and performance of Perspective on a set of microbenchmarks and datacenter applications. Perspective has an execution overhead over an unprotected kernel of only 3.5% on microbenchmarks and only 1.2% on datacenter applications.

## 中文摘要

瞬态执行攻击（transient execution attack）对计算系统构成了前所未有的威胁。保护操作系统（OS）异常困难，因为 OS 中的一个瞬态执行组件（transient execution gadget）就有可能泄露整个内存的内容。本工作提出 Perspective，一个用于为 OS 构建灵活且安全的推测执行防御的原理化框架（principled framework）。Perspective 提供一种灵活的接口，使 OS 能够将其安全需求传达给硬件防御机制，从而以极小的性能开销实现针对瞬态执行攻击的定制化保护。Perspective 的设计由 OS 内核中瞬态执行攻击的分类学（taxonomy）所驱动：(i) 主动瞬态执行攻击，即攻击者进程利用其自身的内核线程在内核中推测执行一个瞬态执行组件；(ii) 被动瞬态执行攻击，即攻击者胁迫受害进程的内核线程执行一个瞬态执行组件。基于该分类学，Perspective 分别引入数据推测视图（Data Speculation Views, DSV）与指令推测视图（Instruction Speculation Views, ISV）以缓解主动攻击与被动攻击。DSV 定义给定执行上下文对内核数据的所有权，并阻止对 DSV 之外数据的任何推测访问。ISV 定义给定执行上下文可以推测执行的内核函数集合。任何属于 ISV 之外内核函数的发送者指令（transmitter instruction）——其执行可能泄露秘密，例如加载指令——都被阻止进入推测执行。ISV 开辟了新的机遇：(i) 快速为 OS 中的组件打补丁，(ii) 缩小被动攻击面，(iii) 加速 OS 中瞬态执行组件的审计过程。我们在 Linux 内核中实现了 Perspective 的软件组件，并在 gem5 中对硬件组件进行建模。我们在一组微基准测试与数据中心应用上评估了 Perspective 的安全性与性能。相对于未受保护的内核，Perspective 在微基准测试上的执行开销仅为 3.5%，在数据中心应用上仅为 1.2%。

## 英文关键词

Operating Systems; Security; Speculative Execution; Virtualization

## 中文关键词

操作系统；安全；推测执行；虚拟化

[返回 Session 6B](index.md) · [ISCA 2024 主页](../index.md)
