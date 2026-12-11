---
title: "RELIEF: Relieving Memory Pressure In SoCs Via Data Movement-Aware Accelerator Scheduling"
description: "HPCA 2024 · Accelerator"
tags:
  - "HPCA2024"
  - "Accelerator"
---

# RELIEF: Relieving Memory Pressure In SoCs Via Data Movement-Aware Accelerator Scheduling

**作者：** Sudhanshu Gupta（University of Rochester）；Sandhya Dwarkadas（University of Virginia）

**会议：** HPCA 2024，pp. 1063–1079；[DOI](https://doi.org/10.1109/HPCA57654.2024.00084)

---

## 中文标题

RELIEF：通过数据搬运感知的加速器调度缓解 SoC 内存压力

## 英文摘要

Data movement latency when using on-chip accelerators in emerging heterogeneous architectures is a serious performance bottleneck. While hardware/software mechanisms such as peer-to-peer DMA between producer/consumer accelerators allow bypassing main memory and significantly reduce main memory contention, schedulers in both the hardware and software domains remain oblivious to their presence. Instead, most contemporary schedulers tend to be deadline-driven, with improved utilization and/or throughput serving as secondary or co-primary goals. This lack of focus on data communication will only worsen execution times as accelerator latencies reduce.

In this paper, we present RELIEF (RElaxing Least-laxity to Enable Forwarding), an online least laxity-driven accelerator scheduling policy that relieves memory pressure in accelerator-rich architectures via data movement-aware scheduling. RELIEF leverages laxity (time margin to a deadline) to opportunistically utilize available hardware data forwarding mechanisms while minimizing quality-of-service (QoS) degradation and unfairness. RELIEF achieves up to 50% more forwards compared to state-of-the-art policies, reducing main memory traffic and energy consumption by up to 32% and 18%, respectively. At the same time, RELIEF meets 14% more task deadlines on average and reduces worst-case deadline violation by 14%, highlighting QoS and fairness improvements.

## 中文摘要

在新型异构架构中使用片上加速器时，数据搬运时延是一个严重的性能瓶颈。虽然诸如生产者/消费者加速器之间点对点 DMA 之类的软硬件机制允许绕过主存并显著降低主存争用，但硬件与软件两个层面的调度器对它们的存在仍然视而不见。相反，多数当代调度器倾向于以截止期限驱动，把提升利用率或吞吐作为次要或并列首要目标。随着加速器时延不断降低，这种对数据通信的忽视只会让执行时间进一步恶化。

本文提出 RELIEF（RElaxing Least-laxity to Enable Forwarding）——一种在线的、以最小松弛度驱动的加速器调度策略，通过数据搬运感知的调度缓解加速器密集架构中的内存压力。RELIEF 利用松弛度（距截止期限的时间余量）在把服务质量（QoS）下降与不公平性降到最低的同时，机会性地利用可用的硬件数据转发机制。相比最先进的策略，RELIEF 实现的转发多出至多 50%，使主存流量与能耗分别降低多达 32% 与 18%。与此同时，RELIEF 平均多满足 14% 的任务截止期限，并将最坏情况下的截止期限违例减少 14%，凸显了 QoS 与公平性的改善。

## 英文关键词

accelerator scheduling; data movement; laxity; forwarding; quality of service

## 中文关键词

加速器调度；数据搬运；松弛度；数据转发；服务质量

[返回 Session 10A](index.md) · [HPCA 2024 主页](../index.md)
