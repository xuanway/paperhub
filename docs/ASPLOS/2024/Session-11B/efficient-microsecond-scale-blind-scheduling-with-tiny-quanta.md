---
title: "Efficient Microsecond-scale Blind Scheduling with Tiny Quanta"
description: "ASPLOS 2024 · Session 11B · Tiny Quanta：微秒级时间片下的高效盲调度"
tags:
  - "ASPLOS2024"
  - "Blind scheduling"
  - "microsecond scale"
  - "tail latency"
---

# Efficient Microsecond-scale Blind Scheduling with Tiny Quanta

**中文标题：** Tiny Quanta：微秒级时间片下的高效盲调度

**所属 Session：** [Session 11B](index.md) · [ASPLOS 2024](../index.md)

**作者：** Zhihong Luo, Sam Son, Dev Bali, Emmanuel Amaro, Amy Ousterhout, Sylvia Ratnasamy, Scott Shenker

**来源：** ASPLOS 2024 第 2 卷，pp. 305–319；[DOI](https://doi.org/10.1145/3620665.3640381)

## 英文摘要

A longstanding performance challenge in datacenter-based applications is how to efficiently handle incoming client requests that spawn many very short (μs scale) jobs that must be handled with high throughput and low tail latency. When no assumptions are made about the duration of individual jobs, or even about the distribution of their durations, this requires blind scheduling with frequent and efficient preemption, which is not scalably supported for μs-level tasks. We present Tiny Quanta (TQ), a system that enables efficient blind scheduling of μs-level workloads. TQ performs fine-grained preemptive scheduling and does so with high performance via a novel combination of two mechanisms: forced multitasking and two-level scheduling. Evaluations with a wide variety of μs-level workloads show that TQ achieves low tail latency while sustaining 1.2x to 6.8x the throughput of prior blind scheduling systems.

## 中文摘要

基于数据中心的应用中一个长期存在的性能挑战是：如何高效处理到来的客户端请求，这些请求会产生大量极短（微秒级）的作业，而处理它们必须兼顾高吞吐与低尾延迟。当对单个作业的持续时间、甚至对其时长的分布都不作任何假设时，就需要采用盲调度，并配以频繁而高效的抢占，而现有系统无法对微秒级任务提供可扩展的支持。我们提出 Tiny Quanta（TQ），一个能够对微秒级工作负载实现高效盲调度的系统。TQ 通过两种机制的新颖组合——强制多任务（forced multitasking）与两级调度——实现细粒度抢占式调度并保持高性能。针对多种微秒级工作负载的评估表明，TQ 在实现低尾延迟的同时，吞吐达到先前盲调度系统的 1.2x 至 6.8x。

## 英文关键词

Blind scheduling ; microsecond scale ; tail latency

## 中文关键词

盲调度；微秒级规模；尾延迟

[返回 Session 11B](index.md) · [ASPLOS 2024 主页](../index.md)