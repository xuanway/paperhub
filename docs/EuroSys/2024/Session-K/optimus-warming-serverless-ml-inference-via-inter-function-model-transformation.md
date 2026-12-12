---
title: "Optimus: Warming Serverless ML Inference via Inter-Function Model Transformation"
description: "EuroSys 2024 · Session K · Optimus：通过函数间模型变换预热无服务器 ML 推理"
tags:
  - "EuroSys2024"
  - "Serverless computing"
  - "ML inference"
  - "cold start"
---

# Optimus: Warming Serverless ML Inference via Inter-Function Model Transformation

**中文标题：** Optimus：通过函数间模型变换预热无服务器 ML 推理

**所属 Session：** [Session K](index.md) · [EuroSys 2024](../index.md)

**作者：** Zicong Hong（The Hong Kong Polytechnic University）；Jian Lin（Shantou University）；Song Guo（Hong Kong Polytechnic University）；Sifu Luo, Wuhui Chen（Sun Yat-sen University）；Roger Wattenhofer（ETH Zurich）；Yue Yu（Peng Cheng Laboratory）

**来源：** EuroSys 2024，pp. 1039–1053；[DOI](https://doi.org/10.1145/3627703.3629567)

## 英文摘要

ServerlessMLinferenceisanemergingcloudcomputingparadigm for low-cost, easy-to-manage inference services. In serverless MLinference, each call is executed in a container; however,the cold start of containers results in long inference delays. Unfortunately,most existing works donot workwell because they still need to load models into containers from scratch, which is the bottleneck based on our observations. Therefore, this paper proposes a low-latency serverless MLinference system called Optimus via a new container management scheme. Our key insight is that the loading of a new model can be significantly accelerated when using an existing model with a similar structure in a warm but idle container. We thus develop a novel idea of inter-function model transformation for serverless MLinference, which delves into models within containers at a finer granularity of operations, designs a set of in-container meta-operators for bothCNNandtransformermodeltransformation,and develops an efficient scheduling algorithm with linear complexity for a low-cost transformation strategy. Our evaluations on thousands of models show that Optimus reduces inference latencyby24.00% ∼ 47.56%in both simulated and real-world workloads compared to state-of-the-artwork.

## 中文摘要

无服务器 ML 推理是一种新兴的云计算范式，用于提供低成本、易于管理的推理服务。在无服务器 ML 推理中，每一次调用都在一个容器中执行；然而，容器的冷启动会导致很长的推理延迟。遗憾的是，大多数现有工作效果不佳，因为根据我们的观察，它们仍然需要从零开始把模型加载到容器中，而这正是瓶颈所在。因此，本文通过一种新的容器管理方案提出了一个低延迟的无服务器 ML 推理系统 Optimus。我们的关键洞见是：当处于热状态但空闲的容器中已经存在一个结构相似的模型时，加载新模型可以被显著加速。据此，我们提出了一种用于无服务器 ML 推理的函数间模型变换的新思路，它以更细粒度的操作深入到容器内部的模型，为 CNN 和 transformer 模型的变换设计了一组容器内元算子，并开发了一种具有线性复杂度的高效调度算法，以实现低成本的变换策略。我们在数千个模型上的评估表明，与最先进的工作相比，Optimus 在模拟负载与真实负载中都将推理延迟降低了 24.00% ~ 47.56%。

## 英文关键词

Serverless computing; ML inference; cold start

## 中文关键词

无服务器计算；ML 推理；冷启动

[返回 Session K](index.md) · [EuroSys 2024 主页](../index.md)
