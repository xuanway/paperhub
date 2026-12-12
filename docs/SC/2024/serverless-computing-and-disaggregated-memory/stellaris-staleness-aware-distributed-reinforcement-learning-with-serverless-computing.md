---
title: "Stellaris: Staleness-aware Distributed Reinforcement Learning with Serverless Computing"
description: "SC 2024 · Serverless Computing and Disaggregated Memory · Stellaris：基于无服务器计算的陈旧度感知分布式强化学习"
tags:
  - "SC2024"
  - "Distributed Computing"
  - "Middleware and System Software"
---

# Stellaris: Staleness-aware Distributed Reinforcement Learning with Serverless Computing

**中文标题：** Stellaris：基于无服务器计算的陈旧度感知分布式强化学习

**所属 Session：** [Serverless Computing and Disaggregated Memory](index.md) · [SC 2024](../index.md)

**作者：** Hanfei Yu, Hao Wang, Devesh Tiwari, Jian Li, Seung-Jong Park

**来源：** SC 2024，pp. 607–623；[DOI](https://doi.org/10.1109/SC41406.2024.00045)

## 英文摘要

Deep reinforcement learning (DRL) has achieved remarkable success in diverse areas, including gaming AI, scientific simulations, and large-scale (HPC) system scheduling. DRL training, which involves a trial-and-error process, demands considerable time and computational resources. To overcome this challenge, distributed DRL algorithms and frameworks have been developed to expedite training by leveraging large-scale resources. However, existing distributed DRL solutions rely on synchronous learning with serverful infrastructures, suffering from low training efficiency and overwhelming training costs. This paper proposes Stellaris, the first to introduce a generic asynchronous learning paradigm for distributed DRL training with serverless computing. We devise an importance sampling truncation technique to stabilize DRL training and develop a staleness-aware gradient aggregation method tailored to the dynamic staleness in asynchronous serverless DRL training. Experiments on AWS EC2 regular testbeds and HPC clusters show that Stellaris outperforms existing state-of-the-art DRL baselines by achieving 2.2× higher rewards (i.e., training quality) and reducing 41% training costs.

## 中文摘要

深度强化学习（DRL）在多个领域取得了显著成功，包括游戏 AI、科学仿真以及大规模（HPC）系统调度。DRL 训练涉及试错过程，需要大量时间和计算资源。为克服这一挑战，人们开发了分布式 DRL 算法与框架，通过利用大规模资源来加速训练。然而，现有的分布式 DRL 解决方案依赖基于有服务器（serverful）基础设施的同步学习，训练效率低且训练成本高昂。本文提出 Stellaris，首次为基于无服务器计算的分布式 DRL 训练引入了通用的异步学习范式。我们设计了一种重要性采样截断技术以稳定 DRL 训练，并针对异步无服务器 DRL 训练中的动态陈旧度，开发了一种陈旧度感知的梯度聚合方法。在 AWS EC2 常规测试平台和 HPC 集群上的实验表明，Stellaris 取得了 2.2 倍的更高奖励（即训练质量），并降低了 41% 的训练成本，优于现有的最先进 DRL 基线。

## 中文关键词

深度强化学习；异步训练；无服务器计算；重要性采样；梯度聚合

[返回 Serverless Computing and Disaggregated Memory](index.md) · [SC 2024 主页](../index.md)
