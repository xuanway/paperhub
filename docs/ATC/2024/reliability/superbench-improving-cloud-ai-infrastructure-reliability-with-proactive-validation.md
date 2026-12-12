---
title: "SuperBench: Improving Cloud AI Infrastructure Reliability with Proactive Validation"
description: "ATC 2024 · Reliability · SuperBench：通过主动验证提升云 AI 基础设施可靠性"
tags:
  - "ATC2024"
  - "AI infrastructure"
  - "reliability"
  - "gray failure"
---

# SuperBench: Improving Cloud AI Infrastructure Reliability with Proactive Validation

**中文标题：** SuperBench：通过主动验证提升云 AI 基础设施可靠性

**所属 Session：** [Reliability](index.md) · [ATC 2024](../index.md)

**作者：** Yifan Xiong, Yuting Jiang, Ziyue Yang, Lei Qu, Guoshuai Zhao, Shuguang Liu, Dong Zhong, Boris Pinzur, Jie Zhang, Yang Wang, Jithin Jose, Hossein Pourreza, Jeff Baxter, Kushal Datta, Prabhat Ram, Luke Melton, Joe Chau, Peng Cheng, Yongqiang Xiong, Lidong Zhou

**来源：** ATC 2024，pp. 835–850；[官方页面](https://www.usenix.org/conference/atc24/presentation/xiong)

## 英文摘要

Reliability in cloud AI infrastructure is crucial for cloud service providers, prompting the widespread use of hardware redundancies. However, these redundancies can inadvertently lead to hidden degradation, so called "gray failure", for AI workloads, significantly affecting end-to-end performance and concealing performance issues, which complicates root cause analysis for failures and regressions. We introduce SuperBench, a proactive validation system for AI infrastructure that mitigates hidden degradation caused by hardware redundancies and enhances overall reliability. SuperBench features a comprehensive benchmark suite, capable of evaluating individual hardware components and representing most real AI workloads. It comprises a Validator which learns benchmark criteria to clearly pinpoint defective combalance validation time and issue-related penalties, enabling optimal timing for validation execution with a tailored subset of benchmarks. Through testbed evaluation and simulation, we demonstrate that SuperBench can increase the mean time between incidents by up to 22.61×. SuperBench has been successfully deployed in Azure production, validating hundreds of thousands of GPUs over the last two years.

## 中文摘要

云 AI 基础设施的可靠性对云服务提供商至关重要，这促使硬件冗余被广泛采用。然而这些冗余可能无意中导致对 AI 负载的隐藏退化，即所谓“灰色故障”，它显著影响端到端性能并掩盖性能问题，使故障与性能回归的根因分析变得复杂。我们提出 SuperBench，一个面向 AI 基础设施的主动验证系统，它缓解硬件冗余引起的隐藏退化并提升整体可靠性。SuperBench 具备全面的基准测试套件，能够评估单个硬件组件并代表大多数真实 AI 负载。它包含一个 Validator，通过学习基准判据来清晰地定位有缺陷的组件，并对验证时间与问题相关惩罚加以平衡，从而以定制的基准子集实现验证执行的最优时机。通过测试床评估和仿真，我们证明 SuperBench 可将事件间平均时间延长最多 22.61×。SuperBench 已成功部署在 Azure 生产中，在过去两年里验证了数十万块 GPU。

## 英文关键词

AI infrastructure ; reliability ; gray failure ; proactive validation ; benchmark suite

## 中文关键词

AI 基础设施；可靠性；灰色故障；主动验证；基准测试套件

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
