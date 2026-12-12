---
title: "CPS: A Cooperative Para-virtualized Scheduling Framework for Manycore Machines"
description: "ASPLOS 2024 · Session 11B · CPS：面向众核机器的协作式半虚拟化调度框架"
tags:
  - "ASPLOS2024"
  - "para-virtualized scheduling"
  - "manycore machine"
  - "double scheduling"
---

# CPS: A Cooperative Para-virtualized Scheduling Framework for Manycore Machines

**中文标题：** CPS：面向众核机器的协作式半虚拟化调度框架

**所属 Session：** [Session 11B](index.md) · [ASPLOS 2024](../index.md)

**作者：** Yuxuan Liu, Tianqiang Xu, Zeyu Mi, Zhichao Hua, Binyu Zang, Haibo Chen

**来源：** ASPLOS 2024 第 4 卷，pp. 43–56；[DOI](https://doi.org/10.1145/3623278.3624762)

## 英文摘要

Today’s cloud platforms oﬀer large virtual machine (VM) instances with multiple virtual CPUs (vCPU) on manycore machines. These machines typically have a deep memory hierarchy to enhance communication between cores. Although previous researches have primarily focused on addressing the performance scalability issues caused by the double scheduling problem in virtualized environments, they mainly concentrated on solving the preemption problem of synchronization primitives and the traditional NUMA architecture. This paper speciﬁcally targets a new aspect of scalability issues caused by the absence of runtime hypervisor-internal states (RHS). We demonstrate two typical RHS problems, namely the invisible pCPU (physical CPU) load and dynamic cache group mapping. These RHS problems result in a collapse in VM performance and low CPU utilization because the guest VM lacks visibility into the latest runtime internal states maintained by the hypervisor, such as pCPU load and vCPU-pCPU mappings. Consequently, the guest VM makes ineﬃcient scheduling decisions. To address the RHS issue, we argue that the solution lies in exposing the latest scheduling decisions made by both the guest and host schedulers to each other. Hence, we present a cooperative para-virtualized scheduling framework called CPS, which facilitates the proactive exchange of timely scheduling information between the hypervisor and guest VMs. To ensure eﬀective scheduling decisions for VMs, a series of techniques are proposed based on the exchanged information. We have implemented CPS in Linux KVM and have designed corresponding solutions to tackle the two RHS problems. Evaluation results demonstrate that CPS signiﬁcantly improves the performance of PARSEC by 81.1% and FxMark by 1.01x on average for the two identiﬁed problems.

## 中文摘要

如今云平台在众核机器上提供带有多个虚拟 CPU（vCPU）的大型虚拟机（VM）实例。这些机器通常具有深层次的存储层次结构，以增强核间通信。尽管先前的研究主要关注解决虚拟化环境中双重调度问题引起的性能可扩展性问题，但它们主要集中于解决同步原语的抢占问题以及传统 NUMA 架构。本文特别针对由运行时 hypervisor 内部状态（runtime hypervisor-internal states，RHS）缺失所引起的一类新的可扩展性问题。我们展示了两个典型的 RHS 问题，即不可见的 pCPU（物理 CPU）负载与动态缓存组映射。这些 RHS 问题导致 VM 性能崩溃和 CPU 利用率低下，原因在于客户机 VM 无法看到 hypervisor 维护的最新运行时内部状态，例如 pCPU 负载与 vCPU-pCPU 映射。因此，客户机 VM 会做出低效的调度决策。为解决 RHS 问题，我们认为解决方案在于把客户机与主机调度器各自做出的最新调度决策相互暴露。为此，我们提出了一个称为 CPS 的协作式半虚拟化调度框架，它促进 hypervisor 与客户机 VM 之间主动交换即时的调度信息。为确保为 VM 做出有效的调度决策，我们基于所交换的信息提出了一系列技术。我们在 Linux KVM 中实现了 CPS，并针对这两个 RHS 问题设计了相应的解决方案。评估结果表明，针对所识别的两个问题，CPS 使 PARSEC 性能提升 81.1%，FxMark 平均提升 1.01x。

## 英文关键词

para-virtualized scheduling ; manycore machine ; double scheduling ; runtime hypervisor-internal states ; cache group mapping

## 中文关键词

半虚拟化调度；众核机器；双重调度；运行时 hypervisor 内部状态；缓存组映射

[返回 Session 11B](index.md) · [ASPLOS 2024 主页](../index.md)