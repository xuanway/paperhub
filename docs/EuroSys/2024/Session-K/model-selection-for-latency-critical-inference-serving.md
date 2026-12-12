---
title: "Model Selection for Latency-Critical Inference Serving"
description: "EuroSys 2024 · Session K · 面向延迟敏感推理服务的模型选择"
tags:
  - "EuroSys2024"
  - "Inference serving systems"
  - "Model selection"
  - "Query scheduling"
---

# Model Selection for Latency-Critical Inference Serving

**中文标题：** 面向延迟敏感推理服务的模型选择

**所属 Session：** [Session K](index.md) · [EuroSys 2024](../index.md)

**作者：** Daniel Mendoza, Francisco Romero, Caroline Trippel（Stanford University）

**来源：** EuroSys 2024，pp. 1016–1038；[DOI](https://doi.org/10.1145/3627703.3629565)

## 英文摘要

In an inference service system, model selection and scheduling (MS&S) schemes map inference queries to trained machine learning (ML) models, hosted on a finite set of workers, to solicit accurate predictions within strict latency targets. MS&S is challenged by both varying query load and stochastic query inter-arrival patterns; however, state-of-the-art MS&S approaches conservative ly account for load exclusively. In this paper, we first show that explicitly considering inter-arrival patterns creates opportunities to map queries to higher-accuracy (higher-latency) models during intermittent arrival lulls. We then propose RAMSIS, a framework for generating MS&S policies that exploits this finding. RAMSIS leverages a statistical problem model of query load and inter-arrival pattern to produce policies that maximize accuracy given some latency target. We evaluate RAMSIS -generated MS&S policies alongside state-of-the-art approaches. Notably, RAMSIS requires as low as 50.00% (on average 18.77%) fewer resources to achieve the same accuracy for an ImageNet image classifi cation task given 26 trained models.

## 中文摘要

在推理服务系统中，模型选择与调度（MS&S）方案负责把推理查询映射到训练好的机器学习（ML）模型上，这些模型托管在有限数量的工作节点上，以便在严格的延迟目标内获得准确的预测。MS&S 同时受到查询负载变化和查询到达间隔随机性的挑战；然而，最先进的 MS&S 方法只是保守地考虑了负载。在本文中，我们首先表明，显式地考虑查询的到达间隔模式，可以在间歇性的到达低谷期把查询映射到精度更高（延迟更大）的模型上，从而创造出新的机会。随后我们提出 RAMSIS，一个用于生成 MS&S 策略的框架，它利用了上述发现。RAMSIS 借助一个关于查询负载与到达间隔模式的统计问题模型来生成策略，在给定某一延迟目标的前提下最大化精度。我们把 RAMSIS 生成的 MS&S 策略与最先进的方法一同进行了评估。值得注意的是，在给定 26 个已训练模型、执行 ImageNet 图像分类任务时，要达到相同的精度，RAMSIS 所需的资源最多可减少 50.00%（平均减少 18.77%）。

## 英文关键词

Inference serving systems; Model selection; Query scheduling; Systems for machine learning; Machine learning for systems; Markov decision processes

## 中文关键词

推理服务系统；模型选择；查询调度；面向机器学习的系统；面向系统的机器学习；马尔可夫决策过程

[返回 Session K](index.md) · [EuroSys 2024 主页](../index.md)
