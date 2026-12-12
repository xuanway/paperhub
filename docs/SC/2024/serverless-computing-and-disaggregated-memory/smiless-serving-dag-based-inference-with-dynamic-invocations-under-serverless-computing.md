---
title: "SMIless: Serving DAG-based Inference with Dynamic Invocations under Serverless Computing"
description: "SC 2024 · Serverless Computing and Disaggregated Memory · SMIless：在无服务器计算下以动态调用方式服务基于 DAG 的推理"
tags:
  - "SC2024"
  - "Distributed Computing"
  - "Middleware and System Software"
---

# SMIless: Serving DAG-based Inference with Dynamic Invocations under Serverless Computing

**中文标题：** SMIless：在无服务器计算下以动态调用方式服务基于 DAG 的推理

**所属 Session：** [Serverless Computing and Disaggregated Memory](index.md) · [SC 2024](../index.md)

**作者：** Chengzhi Lu, Huanle Xu, Yudan Li, Wenyan Chen, Kejiang Ye, Chengzhong Xu

**来源：** SC 2024，pp. 590–606；[DOI](https://doi.org/10.1109/SC41406.2024.00044)

## 英文摘要

The deployment of ML serving applications, featuring multiple inference functions on serverless platforms, has gained substantial popularity, leading to numerous developments of new systems. However, these systems often focus on optimizing resource provisioning and cold start management separately, ultimately resulting in higher monetary costs. This paper introduces SMIless, a highly efficient serverless system tailored for serving DAG-based ML inference in heterogeneous environments. SMIless effectively co-optimizes resource configuration and cold-start management in the context of dynamic invocations. This is achieved by seamlessly integrating adaptive pre-warming windows, striking an effective balance between performance and cost. We have implemented SMIless on top of OpenFaaS and conducted extensive evaluations using real-world ML serving applications. The experimental results demonstrate that SMIless can achieve up to a 5.73× reduction in the overall costs while meeting the SLA requirements for all user requests, surpassing the performance of state-of-the-art solutions.

## 中文摘要

在无服务器平台上部署包含多个推理函数的机器学习服务应用已变得相当流行，催生了众多新系统的开发。然而，这些系统往往分别优化资源供给与冷启动管理，最终导致更高的金钱成本。本文介绍 SMIless，这是一个专为在异构环境中服务基于 DAG 的机器学习推理而定制的高效无服务器系统。SMIless 在动态调用的场景下有效协同优化资源配给与冷启动管理。这是通过无缝集成自适应预热窗口来实现的，从而在性能与成本之间取得有效平衡。我们在 OpenFaaS 之上实现了 SMIless，并使用真实世界的机器学习服务应用进行了广泛评估。实验结果表明，在满足所有用户请求的 SLA 要求的同时，SMIless 可将总体成本最多降低 5.73 倍，超越了最先进的解决方案的性能。

## 英文关键词

Serverless, DAG-based Inference, Dynamic Invocation

## 中文关键词

无服务器计算；基于 DAG 的推理；动态调用

[返回 Serverless Computing and Disaggregated Memory](index.md) · [SC 2024 主页](../index.md)
