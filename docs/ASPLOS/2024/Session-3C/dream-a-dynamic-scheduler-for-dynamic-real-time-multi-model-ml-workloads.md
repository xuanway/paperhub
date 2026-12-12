---
title: "DREAM: A Dynamic Scheduler for Dynamic Real-time Multi-model ML Workloads"
description: "ASPLOS 2024 · Session 3C · DREAM：面向动态实时多模型 ML 负载的动态调度器"
tags:
  - "ASPLOS2024"
  - "real-time multi-model ML workloads"
  - "scheduling"
  - "multi-accelerator systems"
---

# DREAM: A Dynamic Scheduler for Dynamic Real-time Multi-model ML Workloads

**中文标题：** DREAM：面向动态实时多模型 ML 负载的动态调度器

**所属 Session：** [Session 3C](index.md) · [ASPLOS 2024](../index.md)

**作者：** Seah Kim, Hyoukjun Kwon, Jinook Song, Jihyuck Jo, Yu-Hsin Chen, Liangzhen Lai, Vikas Chandra

**来源：** ASPLOS 2024 第 4 卷，pp. 73–86；[DOI](https://doi.org/10.1145/3623278.3624753)

## 英文摘要

Emerging real-time multi-model ML (RTMM) workloads such as AR/VR and drone control involve dynamic behaviors in various granularity; task, model, and layers within a model. Such dynamic behaviors introduce new challenges to the system software in an ML system since the overall system load is not completely predictable, unlike traditional ML workloads. In addition, RTMM workloads require real-time processing, involve highly heterogeneous models, and target resource-constrained devices. Under such circumstances, developing an effective scheduler gains more importance to better utilize underlying hardware considering the unique characteristics of RTMM workloads. Therefore, we propose a new scheduler, DREAM, which effectively handles various dynamicity in RTMM workloads targeting multi-accelerator systems. DREAM quantifies the unique requirements for RTMM workloads and utilizes the quantified scores to drive scheduling decisions, considering the current system load and other inference jobs on different models and input frames. DREAM utilizes tunable parameters that provide fast and effective adaptivity to dynamic workload changes. In our evaluation of five scenarios of RTMM workload, DREAM reduces the overall UXCost, which is an equivalent metric of the energy-delay product (EDP) for RTMM defined in the paper, by 32.2% and 50.0% in the geometric mean (up to 80.8% and 97.6%) compared to state-of-the-art baselines, which shows the efficacy of our scheduling methodology.

## 中文摘要

诸如 AR/VR 与无人机控制等新兴的实时多模型 ML（RTMM）负载，在任务、模型以及模型内的层等多个粒度上都涉及动态行为。与传统的 ML 负载不同，这类动态行为给 ML 系统中的系统软件带来了新挑战，因为整体系统负载无法被完全预测。此外，RTMM 负载要求实时处理、涉及高度异构的模型，并面向资源受限的设备。在此情形下，开发一个有效的调度器，以在考虑 RTMM 负载独特特性的情况下更好地利用底层硬件，变得更加重要。因此，我们提出一个新的调度器 DREAM，它针对多加速器系统有效地处理 RTMM 负载中的各种动态性。DREAM 量化了 RTMM 负载的独特需求，并利用这些量化得分来驱动调度决策，同时考虑当前系统负载以及在其他模型与输入帧上的推理作业。DREAM 使用可调参数，从而对动态负载变化提供快速而有效的适应性。在我们对 RTMM 负载五个场景的评估中，与最先进的基线相比，DREAM 将总体 UXCost（论文中为 RTMM 定义的一种等价于能量-延迟积（EDP）的指标）在几何平均上降低了 32.2% 和 50.0%（最高达 80.8% 和 97.6%），显示出我们调度方法的有效性。

## 英文关键词

real-time multi-model ML workloads ; scheduling ; multi-accelerator systems ; energy-delay product ; adaptivity

## 中文关键词

实时多模型 ML 负载；调度；多加速器系统；能量-延迟积；自适应性

[返回 Session 3C](index.md) · [ASPLOS 2024 主页](../index.md)