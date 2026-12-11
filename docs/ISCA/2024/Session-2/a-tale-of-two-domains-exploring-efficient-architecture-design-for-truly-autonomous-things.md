---
title: "A Tale of Two Domains: Exploring Efficient Architecture Design for Truly Autonomous Things"
description: "ISCA 2024 · Session 2 · 两个领域的对话：探索面向真正自主物联网设备的高效架构设计"
tags:
  - "ISCA2024"
  - "Edge Artificial Intelligence"
  - "Autonomous Embedded Systems"
  - "Intermittent Computing"
---

# A Tale of Two Domains: Exploring Efficient Architecture Design for Truly Autonomous Things

**中文标题：** 两个领域的对话：探索面向真正自主物联网设备的高效架构设计

**所属 Session：** [Session 2](index.md) · [ISCA 2024](../index.md)

**作者：** Xiaofeng Hou, Tongqiao Xu, Chao Li, Cheng Xu, Jiacheng Liu, Yang Hu, Jieru Zhao, Jingwen Leng, Kwang-Ting Cheng, Minyi Guo

**来源：** ISCA 2024，pp. 167–181；[DOI](https://doi.org/10.1109/ISCA59077.2024.00022)

## 英文摘要

Autonomous Things (AuT) refers to a collection of self-sufficient tiny devices capable of performing intelligent computations. Looking ahead, AuT promises to enable ubiquitous deployment of intelligence on many emerging consumer electronics and mission-critical infrastructures. Nevertheless, there is an important research gap to date: architecting efficient AuT systems requires both energy autonomy (EA) and inference autonomy (IA). In other words, practical AuT application scenarios necessitate tailored architectures with significantly expanded inference performance and more efficient use of energy. We present CHRYSALIS, a novel automated EA/IA co-design methodology for autonomous things. It aims to guide the transition from a traditional EA-only and IA-only design approach to a truly AuT-oriented architecture design. To fully understand the interrelationship between the EA domain and the IA domain, CHRYSALIS first introduces an architectural modeling framework encompassing every key AuT module involving energy harvesting, intermittent execution, and accelerator control. Based on the holistic system model, we design an intelligent architecture generation tool that can help find the ideal design for targeted AuT scenarios adhering to different SWaP (Size, Weight and Power) constraints. To validate our work, we use CHRYSALIS for fast construction and exploration of efficient AuT design and pre-RTL design in representative AuT scenarios. Extensive evaluation shows that CHRYSALIS outperforms state-of-the-art designs and our proposed technique shows 56.4% better performance on average. We believe that the methodology and tools developed in this paper will foster the development of more performant and practical architectures in the upcoming AuT era.

## 中文摘要

自主物联网设备（Autonomous Things，AuT）指的是一类能够执行智能计算的自给自足的微型设备集合。展望未来，AuT 有望在许多新兴消费电子和关键任务基础设施上实现智能的普适部署。然而，迄今为止存在一个重要的研究空白：设计高效的 AuT 系统需要同时具备能量自主（energy autonomy，EA）和推理自主（inference autonomy，IA）。换言之，实际的 AuT 应用场景需要量身定制的架构，以显著提升推理性能并更高效地使用能量。我们提出 CHRYSALIS，一种面向自主物联网设备的新颖自动化 EA/IA 协同设计方法。它旨在引导从传统的仅能量自主（EA-only）和仅推理自主（IA-only）设计方法，转向真正面向 AuT 的架构设计。为充分理解 EA 域与 IA 域之间的相互关系，CHRYSALIS 首先引入一个体系结构建模框架，涵盖每个关键的 AuT 模块，包括能量收集、间歇执行和加速器控制。基于该整体系统模型，我们设计了一个智能架构生成工具，可帮助找到符合不同 SWaP（尺寸、重量与功耗）约束的、面向目标 AuT 场景的理想设计。为验证我们的工作，我们在有代表性的 AuT 场景中使用 CHRYSALIS 快速构建和探索高效的 AuT 设计以及 pre-RTL 设计。广泛的评估表明，CHRYSALIS 优于最先进的设计，我们提出的技术平均性能提升 56.4%。我们相信，本文所开发的方法与工具将推动在即将到来的 AuT 时代设计出更高性能、更实用的架构。

## 英文关键词

Edge Artificial Intelligence; Autonomous Embedded Systems; Intermittent Computing; Accelerator; Deep Learning

## 中文关键词

边缘人工智能；自主嵌入式系统；间歇计算；加速器；深度学习

[返回 Session 2](index.md) · [ISCA 2024 主页](../index.md)
