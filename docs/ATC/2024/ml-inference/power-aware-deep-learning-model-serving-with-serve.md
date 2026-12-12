---
title: "Power-aware Deep Learning Model Serving with μ-Serve"
description: "ATC 2024 · ML Inference · μ-Serve：功耗感知的深度学习模型服务"
tags:
  - "ATC2024"
  - "model serving"
  - "GPU frequency scaling"
  - "power saving"
---

# Power-aware Deep Learning Model Serving with μ-Serve

**中文标题：** μ-Serve：功耗感知的深度学习模型服务

**所属 Session：** [ML Inference](index.md) · [ATC 2024](../index.md)

**作者：** Haoran Qiu, Weichao Mao, Archit Patke, Shengkun Cui, Saurabh Jha, Chen Wang, Hubertus Franke, Zbigniew Kalbarczyk, Tamer Başar, Ravishankar K. Iyer

**来源：** ATC 2024，pp. 75–94；[官方页面](https://www.usenix.org/conference/atc24/presentation/qiu)

## 英文摘要

With the increasing popularity of large deep learning model-serving workloads, there is a pressing need to reduce the energy consumption of a model-serving cluster while maintaining satisfied throughput or model-serving latency requirements. Model multiplexing approaches such as model parallelism, model placement, replication, and batching aim to optimize the model-serving performance. However, they fall short of leveraging the GPU frequency scaling opportunity for power saving. In this paper, we demonstrate (1) the benefits of GPU frequency scaling in power saving for model serving; and (2) the necessity for co-design and optimization of fine-grained model multiplexing and GPU frequency scaling. We explore the co-design space and present a novel power-aware model-serving system, µ-Serve. µ-Serve is a model-serving framework that optimizes the power consumption and model-serving latency/throughput of serving multiple ML models efficiently in a homogeneous GPU cluster. Evaluation results on production workloads show that µ-Serve achieves 1.2–2.6× power saving by dynamic GPU frequency scaling (up to 61% reduction) without SLO attainment violations.

## 中文摘要

随着大型深度学习模型服务工作负载日益普及，迫切需要降低模型服务集群的能耗，同时保持满足要求的吞吐量或模型服务延迟需求。模型多路复用（model multiplexing）方法，如模型并行、模型放置、副本复制以及批处理，旨在优化模型服务性能。然而，它们未能利用 GPU 频率调节所带来的节能机会。本文论证了：（1）GPU 频率调节在模型服务节能方面的收益；（2）细粒度模型多路复用与 GPU 频率调节协同设计与优化的必要性。我们探索了这一协同设计空间，并提出一种新颖的功耗感知模型服务系统 µ-Serve。µ-Serve 是一个模型服务框架，可在同构 GPU 集群中高效地为多个 ML 模型提供服务，并优化功耗以及模型服务的延迟/吞吐量。在生产工作负载上的评估结果表明，µ-Serve 通过动态 GPU 频率调节（最高降低 61%）实现了 1.2–2.6× 的节能，且不违反 SLO 达成要求。

## 英文关键词

model serving ; GPU frequency scaling ; power saving ; model multiplexing ; SLO

## 中文关键词

模型服务；GPU 频率调节；功耗节省；模型多路复用；SLO

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
