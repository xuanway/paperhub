---
title: "Towards Highly Compatible IO-aware Workflow Scheduling on HPC Systems"
description: "SC 2024 · Scheduling · 面向 HPC 系统的高兼容性 IO 感知工作流调度"
tags:
  - "SC2024"
  - "Distributed Computing"
  - "Middleware and System Software"
  - "Parallel Programming Methods, Models, Languages and Environments"
---

# Towards Highly Compatible IO-aware Workflow Scheduling on HPC Systems

**中文标题：** 面向 HPC 系统的高兼容性 IO 感知工作流调度

**所属 Session：** [Scheduling](index.md) · [SC 2024](../index.md)

**作者：** Yiqin Dai, Ruibo Wang, Yong Dong, Kai Lu

**来源：** SC 2024，pp. 358–372；[DOI](https://doi.org/10.1109/SC41406.2024.00031)

## 英文摘要

Scientific workflows on High-Performance Computing (HPC) consist of multiple data processing and computing tasks with dependencies. Efficiently scheduling computing resources and multi-tier storage across workflow tasks is crucial for optimizing performance. Existing solutions often fall short in achieving the co-scheduling of computing and I/O resources and lack compatibility with HPC system software. In this paper, we introduce a performance model for scheduling workflows on HPC systems to enhance the understanding of workflow scheduling and facilitate the testing of the scheduling algorithm. Additionally, we propose THman, an open-source scientific workflow scheduler featuring our heuristic scheduling algorithm, Highest Contribution First (HCF). THman achieves online co-scheduling of computing and I/O resources for workflows and is designed to work with traditional HPC batch schedulers for high compatibility. We evaluate THman using simulated workloads and real-world workflow applications. Experimental results show that THman reduces workflow makespan by up to 30.9% compared to alternative methods.

## 中文摘要

高性能计算（HPC）上的科学工作流由多个具有依赖关系的数据处理和计算任务组成。在工作流各任务之间高效地调度计算资源与多层存储对于优化性能至关重要。现有解决方案往往无法实现计算与 I/O 资源的协同调度，并且缺乏与 HPC 系统软件的兼容性。本文中，我们提出一个用于在 HPC 系统上调度工作流的性能模型，以加深对工作流调度的理解并便于调度算法的测试。此外，我们提出 THman，这是一个开源科学工作流调度器，包含我们的启发式调度算法——最高贡献优先（HCF）。THman 实现了工作流计算与 I/O 资源的在线协同调度，并被设计为可与传统 HPC 批处理调度器配合使用以实现高兼容性。我们使用模拟工作负载和真实工作流应用对 THman 进行了评估。实验结果表明，与其他方法相比，THman 最多可将工作流完工时间缩短 30.9%。

## 英文关键词

Scientific workflow, HPC systems, Performance model, I/O-aware scheduling algorithm

## 中文关键词

科学工作流；HPC 系统；性能模型；I/O 感知调度算法

[返回 Scheduling](index.md) · [SC 2024 主页](../index.md)
