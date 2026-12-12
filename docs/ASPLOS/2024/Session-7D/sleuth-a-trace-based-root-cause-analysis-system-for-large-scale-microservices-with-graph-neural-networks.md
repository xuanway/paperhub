---
title: "Sleuth: A Trace-Based Root Cause Analysis System for Large-Scale Microservices with Graph Neural Networks"
description: "ASPLOS 2024 · Session 7D · Sleuth：基于调用链的图神经网络大规模微服务根因分析系统"
tags:
  - "ASPLOS2024"
  - "root cause analysis"
  - "microservices"
  - "tracing"
---

# Sleuth: A Trace-Based Root Cause Analysis System for Large-Scale Microservices with Graph Neural Networks

**中文标题：** Sleuth：基于调用链的图神经网络大规模微服务根因分析系统

**所属 Session：** [Session 7D](index.md) · [ASPLOS 2024](../index.md)

**作者：** Yu Gan, Guiyang Liu, Xin Zhang, Qi Zhou, Jiesheng Wu, Jiangwei Jiang

**来源：** ASPLOS 2024 第 4 卷，pp. 324–337；[DOI](https://doi.org/10.1145/3623278.3624758)

## 英文摘要

Cloud microservices are being scaled up due to the rising demand for new features and the convenience of cloud-native technologies. However, the growing scale of microservices complicates the remote procedure call (RPC) dependency graph, exacerbates the tail-of-scale effect, and makes many of the empirical rules for detecting the root cause of end-to-end performance issues unreliable. Additionally, existing open-source microservice benchmarks are too small to evaluate performance debugging algorithms at a production-scale with hundreds or even thousands of services and RPCs. To address these challenges, we present Sleuth, a trace-based root cause analysis (RCA) system for large-scale microservices using unsupervised graph learning. Sleuth leverages a graph neural network to capture the causal impact of each span in a trace, and trace clustering using a trace distance metric to reduce the amount of traces required for root cause localization. A pre-trained Sleuth model can be transferred to different microservice applications without any retraining or with few-shot fine-tuning. To quantitatively evaluate the performance and scalability of Sleuth, we propose a method to generate microservice benchmarks comparable to a production-scale. The experiments on the existing benchmark suites and synthetic large-scale microservices indicate that Sleuth has significantly outperformed the prior work in detection accuracy, performance, and adaptability on a large-scale deployment.

## 中文摘要

由于对新功能的需求不断上升以及云原生技术的便利性，云微服务正在不断扩展规模。然而，微服务规模的不断增长使得远程过程调用（RPC）依赖图更加复杂，加剧了尾部扩展（tail-of-scale）效应，并使许多用于检测端到端性能问题根因的经验规则变得不可靠。此外，现有的开源微服务基准规模太小，无法在具有数百甚至数千个服务和 RPC 的生产规模上评估性能调试算法。为应对这些挑战，我们提出 Sleuth，一个使用无监督图学习、基于调用链（trace）的大规模微服务根因分析（RCA）系统。Sleuth 利用图神经网络捕获调用链中每个 span 的因果影响，并使用基于调用链距离度量的调用链聚类，以减少根因定位所需的调用链数量。预训练的 Sleuth 模型可以迁移到不同的微服务应用，无需任何重新训练或仅需少样本微调。为了定量评估 Sleuth 的性能与可扩展性，我们提出一种生成可与生产规模相当的微服务基准的方法。在现有基准套件和合成大规模微服务上的实验表明，Sleuth 在大规模部署上的检测准确率、性能和适应性方面显著优于先前的工作。

## 英文关键词

root cause analysis ; microservices ; tracing ; graph neural networks ; unsupervised learning

## 中文关键词

根因分析；微服务；调用链追踪；图神经网络；无监督学习

[返回 Session 7D](index.md) · [ASPLOS 2024 主页](../index.md)