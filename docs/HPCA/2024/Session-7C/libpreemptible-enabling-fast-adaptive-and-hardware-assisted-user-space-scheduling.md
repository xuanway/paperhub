---
title: "LibPreemptible: Enabling Fast, Adaptive, and Hardware-Assisted User-Space Scheduling"
description: "HPCA 2024 · Datacenter & Networks"
tags:
  - "HPCA2024"
  - "Datacenter & Networks"
---

# LibPreemptible: Enabling Fast, Adaptive, and Hardware-Assisted User-Space Scheduling

**作者：** Yueying Li, Tenny Yin, Zhiru Zhang, G. Edward Suh（Cornell University）；Nikita Lazarev（Massachusetts Institute of Technology）；David Koufaty, Andy Anderson（Intel Labs）；Kostis Kaffes（Columbia University）

**会议：** HPCA 2024，pp. 922–936；[DOI](https://doi.org/10.1109/HPCA57654.2024.00075)

---

## 中文标题

LibPreemptible：实现快速、自适应且硬件辅助的用户态调度

## 英文摘要

Modern cloud applications are prone to high tail latencies since their requests typically follow highly-dispersive distributions. Prior work has proposed both OS- and system-level solutions to reduce tail latencies for microsecond-scale workloads through better scheduling. Unfortunately, existing approaches like customized dataplane OSes, require significant OS changes, experience scalability limitations, or do not reach the full performance capabilities hardware offers. We propose LibPreemptible, a preemptive user-level threading library that is flexible, lightweight, and scalable. LibPreemptible is based on three key techniques: 1) a fast and lightweight hardware mechanism for delivery of timed interrupts, 2) a general-purpose user-level scheduling interface, and 3) an API for users to express adaptive scheduling policies tailored to the needs of their applications. Compared to the prior state-of-the-art scheduling system Shinjuku, our system achieves significant tail latency and throughput improvements for various workloads without the need to modify the kernel. We also demonstrate the flexibility of LibPreemptible across scheduling policies for real applications experiencing varying load levels and characteristics.

## 中文摘要

现代云应用容易出现高尾时延，因为其请求通常服从高度分散的分布。此前工作提出了操作系统层与系统层的多种方案，通过更好的调度来降低微秒级工作负载的尾时延。遗憾的是，诸如定制数据平面操作系统之类的现有方法需要大幅改动操作系统、存在可扩展性限制，或无法达到硬件所提供的全部性能能力。我们提出 LibPreemptible——一个灵活、轻量且可扩展的抢占式用户级线程库。LibPreemptible 基于三项关键技术：1）用于投递定时中断的快速轻量硬件机制；2）通用的用户级调度接口；3）供用户表达自适应调度策略、以契合其应用需求的 API。相比此前最先进的调度系统 Shinjuku，我们的系统在无需修改内核的前提下，为多种工作负载取得显著的尾时延与吞吐改善。我们还展示了 LibPreemptible 在真实应用经历不同负载水平与特性时，跨多种调度策略的灵活性。

## 英文关键词

user-level scheduling; preemption; tail latency; timed interrupts; microservices

## 中文关键词

用户态调度；抢占；尾时延；定时中断；微服务

[返回 Session 7C](index.md) · [HPCA 2024 主页](../index.md)
