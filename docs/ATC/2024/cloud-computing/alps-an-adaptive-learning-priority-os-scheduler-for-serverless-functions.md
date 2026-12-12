---
title: "ALPS: An Adaptive Learning, Priority OS Scheduler for Serverless Functions"
description: "ATC 2024 · Cloud Computing · ALPS：面向无服务器函数的自适应学习优先级操作系统调度器"
tags:
  - "ATC2024"
  - "FaaS"
  - "kernel scheduling"
  - "shortest remaining process time"
---

# ALPS: An Adaptive Learning, Priority OS Scheduler for Serverless Functions

**中文标题：** ALPS：面向无服务器函数的自适应学习优先级操作系统调度器

**所属 Session：** [Cloud Computing](index.md) · [ATC 2024](../index.md)

**作者：** Yuqi Fu, Ruizhe Shi, Haoliang Wang, Songqing Chen, Yue Cheng

**来源：** ATC 2024，pp. 19–36；[官方页面](https://www.usenix.org/conference/atc24/presentation/fu)

## 英文摘要

FaaS (Function-as-a-Service) workloads feature unique patterns. Serverless functions are ephemeral, highly concurrent, and bursty, with an execution duration ranging from a few milliseconds to a few seconds. The workload behaviors pose new challenges to kernel scheduling. Linux CFS (Completely Fair Scheduler) is workload-oblivious and optimizes long-term fairness via proportional sharing. CFS neglects the short-term demands of CPU time from short-lived serverless functions, severely impacting the performance of short functions. Preemptive shortest job first—shortest remaining process time (SRPT)—prioritizes shorter functions in order to satisfy their short-term demands of CPU time, and therefore, serves as a best-case baseline for optimizing the turnaround time of short functions. A significant downside of approximating SRPT, however, is that longer functions might be starved. In this paper, we propose a novel application-aware kernel scheduler, ALPS (Adaptive Learning, Priority Scheduler), based on two key insights. First, approximating SRPT can largely benefit short functions but may inevitably penalize long functions. Second, CFS provides necessary infrastructure support to implement user-defined priority scheduling. To this end, we design ALPS to have a novel, decoupled scheduler frontend and backend architecture, which unifies approximate SRPT and proportional-share scheduling. ALPS ' frontend sits in the user space and approximates SRPT-inspired priority scheduling by adaptively learning from an SRPT simulation on recent past workload. ALPS ' backend uses eBPF functions hooked to CFS to carry out the continuously learned policies sent from the frontend to inform scheduling decisions in the kernel. This design adds workload intelligence to workloadoblivious OS scheduling while retaining desirable properties of OS schedulers. We evaluate ALPS extensively using two show that ALPS achieves a reduction of 57.2% in average function execution duration, compared to CFS.

## 中文摘要

FaaS（Function-as-a-Service）工作负载具有独特的模式。无服务器函数是短暂的、高度并发的、突发性的，其执行时长从几毫秒到几秒不等。这些工作负载行为给内核调度带来了新的挑战。Linux CFS（完全公平调度器，Completely Fair Scheduler）对工作负载无感知，通过按比例共享来优化长期公平性。CFS 忽视了短命的无服务器函数对 CPU 时间的短期需求，严重影响了短函数的性能。抢占式的最短作业优先——最短剩余处理时间（SRPT）——优先处理较短的函数，以满足它们对 CPU 时间的短期需求，因而成为优化短函数周转时间的最佳情形基线。然而，近似 SRPT 的一个显著缺点是较长的函数可能被饿死。本文基于两个关键洞见，提出一种新颖的应用感知内核调度器 ALPS（自适应学习优先级调度器，Adaptive Learning, Priority Scheduler）。第一，近似 SRPT 可以在很大程度上使短函数受益，但可能不可避免地惩罚长函数。第二，CFS 提供了实现用户自定义优先级调度所必需的基础设施支持。为此，我们将 ALPS 设计为具有新颖的解耦式调度器前端与后端架构，统一了近似 SRPT 与按比例共享调度。ALPS 的前端位于用户空间，通过对近期历史工作负载上的 SRPT 模拟进行自适应学习，来近似受 SRPT 启发的优先级调度。ALPS 的后端使用挂接到 CFS 上的 eBPF 函数，执行前端发来的、持续学习得到的策略，以指导内核中的调度决策。这一设计为工作负载无感知的操作系统调度增添了工作负载智能，同时保留了操作系统调度器应有的优良特性。我们使用两类工作负载对 ALPS 进行了广泛评估，结果表明：与 CFS 相比，ALPS 将平均函数执行时长缩短了 57.2%。

## 英文关键词

FaaS ; kernel scheduling ; shortest remaining process time ; eBPF ; Completely Fair Scheduler

## 中文关键词

FaaS；内核调度；最短剩余处理时间；eBPF；完全公平调度器

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
