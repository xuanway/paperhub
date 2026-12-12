---
title: "Workflow Roofline Model for End-to-end Workflow Performance Analysis"
description: "SC 2024 · Performance Modeling · 面向端到端工作流性能分析的工作流 Roofline 模型"
tags:
  - "SC2024"
  - "Heterogeneous Computing"
  - "Linear Algebra"
  - "Network"
---

# Workflow Roofline Model for End-to-end Workflow Performance Analysis

**中文标题：** 面向端到端工作流性能分析的工作流 Roofline 模型

**所属 Session：** [Performance Modeling](index.md) · [SC 2024](../index.md)

**作者：** Nan Ding, Brian Austin, Yang Liu, Neil Mehta, Steven Farrell, Johannes P. Blaschke, Leonid Oliker, Hai A. Nam, Nicholas J. Wright, Samuel Williams

**来源：** SC 2024，pp. 1022–1036；[DOI](https://doi.org/10.1109/SC41406.2024.00071)

## 英文摘要

As next-generation experimental and observational instruments for scientific research are being deployed with higher resolutions and faster data capture rates, the fundamental demands of producing high-quality scientific throughput require portability and performance to meet the high productivity goals. Understanding such a workflow’s end-to-end performance on HPC systems is formidable work. In this paper, we address this challenge by introducing a Workflow Roofline model, which ties a workflow’s end-to-end performance with peak node- and system-performance constraints. We analyze four workflows: LCLS, a time-sensitive workflow that is bound by system external bandwidth; BerkeleyGW, a traditional HPC workflow that is bound by node-local performance; CosmoFlow, an AI workflow that is bound by the CPU preprocessing; and GPTune, an auto tuner that is bound by the data control flow. We demonstrate the ability of our methodology to understand various aspects of performance and performance bottlenecks on workflows and systems and motivate workflow optimizations.

## 中文摘要

随着用于科学研究的下一代实验与观测仪器以更高分辨率和更快数据采集速率部署，生产高质量科学吞吐量的基本需求要求具备可移植性与性能，以满足高生产力目标。理解此类工作流在 HPC 系统上的端到端性能是一项艰巨的工作。在本文中，我们通过引入工作流 Roofline 模型来应对这一挑战，该模型将工作流的端到端性能与节点级和系统级的峰值性能约束联系起来。我们分析了四个工作流：LCLS，一个受系统外部带宽约束的时间敏感工作流；BerkeleyGW，一个受节点本地性能约束的传统 HPC 工作流；CosmoFlow，一个受 CPU 预处理约束的 AI 工作流；以及 GPTune，一个受数据控制流约束的自动调优器。我们展示了我们的方法能够理解工作流和系统上性能与性能瓶颈的各个方面，并推动工作流优化。

## 英文关键词

Workflow Roofline Model, End-to-end Workflow, Performance Analysis, Performance Evaluation

## 中文关键词

工作流 Roofline 模型；端到端工作流；性能分析；性能评估

[返回 Performance Modeling](index.md) · [SC 2024 主页](../index.md)
