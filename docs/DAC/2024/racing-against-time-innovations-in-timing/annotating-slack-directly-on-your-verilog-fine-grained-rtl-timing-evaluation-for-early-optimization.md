---
title: "Annotating Slack Directly on Your Verilog: Fine-Grained RTL Timing Evaluation for Early Optimization"
description: "DAC 2024 · Racing Against Time: Innovations in Timing · 直接在 Verilog 上标注裕量：面向早期优化的细粒度 RTL 时序评估"
tags:
  - "DAC2024"
  - "RTL timing prediction"
  - "register-transfer level"
  - "fine-grained slack estimation"
---

# Annotating Slack Directly on Your Verilog: Fine-Grained RTL Timing Evaluation for Early Optimization

**中文标题：** 直接在 Verilog 上标注裕量：面向早期优化的细粒度 RTL 时序评估

**所属 Session：** [Racing Against Time: Innovations in Timing](index.md) · [DAC 2024](../index.md)

**作者：** Wenji Fang, Shang Liu, Hongce Zhang, Zhiyao Xie

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a62；[DOI](https://doi.org/10.1145/3649329.3655671)

## 英文摘要

In digital IC design, compared with post-synthesis netlists or layouts, the early register-transfer level (RTL) stage offers greater optimization flexibility for both designers and EDA tools. However, timing information is typically unavailable at this early stage. Some recent machine learning (ML) solutions propose to predict the total negative slack (TNS) and worst negative slack (WNS) of an entire design at the RTL stage, but the fine-grained timing information of individual registers remains unavailable. In this work, we address the unique challenges of RTL timing prediction and introduce our solution named RTL-Timer. To the best of our knowledge, this is the first fine-grained general timing estimator applicable to any given design. RTL-Timer explores multiple promising RTL representations and proposes customized loss functions to capture the maximum arrival time at register endpoints. RTL-Timer's fine-grained predictions are further applied to guide optimization in a standard synthesis flow. The average results on unknown test designs demonstrate a correlation above 0.89, contributing around 3% WNS and 10% TNS improvement after optimization.

## 中文摘要

在数字 IC 设计中，与综合后网表或版图相比，早期的寄存器传输级（RTL）阶段为设计者与 EDA 工具提供了更大的优化灵活性。然而，时序信息在这一早期阶段通常不可获得。一些近期的机器学习（ML）方案提出在 RTL 阶段预测整个设计的总负裕量（TNS）与最差负裕量（WNS），但单个寄存器的细粒度时序信息仍不可获得。在本工作中，我们应对 RTL 时序预测的独特挑战，并引入名为 RTL-Timer 的方案。据我们所知，这是首个适用于任意给定设计的细粒度通用时序估计器。RTL-Timer 探索了多种有前景的 RTL 表示，并提出定制损失函数以捕捉寄存器端点处的最大到达时间。RTL-Timer 的细粒度预测进一步被用于在标准综合流程中指导优化。在未知测试设计上的平均结果表明相关性高于 0.89，优化后带来约 3% 的 WNS 与 10% 的 TNS 改善。

## 英文关键词

RTL timing prediction ; register-transfer level ; fine-grained slack estimation ; machine learning ; synthesis optimization

## 中文关键词

RTL 时序预测；寄存器传输级；细粒度裕量估计；机器学习；综合优化

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
