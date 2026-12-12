---
title: "Draconis: Network-Accelerated Scheduling for Microsecond-Scale Workloads"
description: "EuroSys 2024 · Session D · Draconis：面向微秒级负载的网络加速调度"
tags:
  - "EuroSys2024"
  - "Scheduling"
  - "Programmable Switches"
  - "Microsecond-Scale Workloads"
---

# Draconis: Network-Accelerated Scheduling for Microsecond-Scale Workloads

**中文标题：** Draconis：面向微秒级负载的网络加速调度

**所属 Session：** [Session D](index.md) · [EuroSys 2024](../index.md)

**作者：** Sreeharsha Udayashankar, Ashraf Abdel-Hadi, Ali Mashtizadeh, Samer Al-Kiswany（University of Waterloo）

**来源：** EuroSys 2024，pp. 333–348；[DOI](https://doi.org/10.1145/3627703.3650060)

## 英文摘要

We present Draconis, a novel scheduler for workloads in the range of tens to hundreds of microseconds. Draconis challenges the popular belief that programmable switches cannot house the complex data structures, such as queues, needed to support an in-network scheduler. Using programmable switches, Draconis achieves the low scheduling tail latency and high throughput needed to support these microsecond-scale workloads on large clusters. Furthermore, Draconis supports a wide range of complex scheduling policies, including locality-aware scheduling, priority-based scheduling, and resource-based scheduling. Draconis reduces the 99 percentile scheduling latencies by 3× - 200× when compared to state-of-the-art software based and network-accelerated schedulers, on a range of synthetic workloads. Our evaluation also demonstrates that Draconis has 52× higher throughput than server-based scheduling systems.

## 中文摘要

本文提出 Draconis：一个面向数十至数百微秒量级负载的新颖调度器。Draconis 挑战了「可编程交换机无法承载队列等复杂数据结构、因而难以支撑网内调度器」这一流行看法。借助可编程交换机，Draconis 实现了支撑大规模集群上此类微秒级负载所需的低调度尾时延与高吞吐。此外，Draconis 支持多种复杂调度策略，包括局部性感知调度、基于优先级的调度以及基于资源的调度。在一系列合成负载上，与最先进的软件式与网络加速式调度器相比，Draconis 将 99 分位调度时延降低 3×–200×。评估还表明，Draconis 的吞吐比基于服务器的调度系统高 52×。

## 英文关键词

Scheduling; Programmable Switches; Microsecond-Scale Workloads; In-Network Computing; Tail Latency

## 中文关键词

调度；可编程交换机；微秒级负载；网内计算；尾时延

> 原论文未提供 Keywords 字段，以上 5 个关键词依摘要内容选取。

[返回 Session D](index.md) · [EuroSys 2024 主页](../index.md)
