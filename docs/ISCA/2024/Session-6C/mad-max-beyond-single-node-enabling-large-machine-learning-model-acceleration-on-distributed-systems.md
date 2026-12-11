---
title: "MAD-Max Beyond Single-Node: Enabling Large Machine Learning Model Acceleration on Distributed Systems"
description: "ISCA 2024 · Session 6C · MAD-Max 超越单节点：在分布式系统上实现大规模机器学习模型加速"
tags:
  - "ISCA2024"
  - "Distributed Training"
  - "Distributed Inference"
  - "Machine Learning"
---

# MAD-Max Beyond Single-Node: Enabling Large Machine Learning Model Acceleration on Distributed Systems

**中文标题：** MAD-Max 超越单节点：在分布式系统上实现大规模机器学习模型加速

**所属 Session：** [Session 6C](index.md) · [ISCA 2024](../index.md)

**作者：** Samuel Hsia, Alicia Golden, Bilge Acun, Newsha Ardalani, Zachary DeVito, Gu-Yeon Wei, David Brooks, Carole-Jean Wu

**来源：** ISCA 2024，pp. 818–833；[DOI](https://doi.org/10.1109/ISCA59077.2024.00064)

## 英文摘要

Training and deploying large-scale machine learning models is time-consuming, requires significant distributed computing infrastructures, and incurs high operational costs. Our analysis, grounded in real-world large model training on datacenter-scale infrastructures, reveals that 14∼32% of all GPU hours are spent on communication with no overlapping computation. To minimize this outstanding communication latency and other inherent at-scale inefficiencies, we introduce an agile performance modeling framework, MAD-Max. This framework is designed to optimize parallelization strategies and facilitate hardware-software co-design opportunities. Through the application of MAD-Max to a suite of real-world large-scale ML models on state-of-the-art GPU clusters, we showcase potential throughput enhancements of up to 2.24× for pre-training and up to 5.27× for inference scenarios, respectively.

## 中文摘要

训练与部署大规模机器学习模型十分耗时，需要大量分布式计算基础设施，并带来高昂的运维成本。我们以数据中心规模基础设施上真实的大模型训练为基础开展的分析表明，在所有 GPU 机时中有 14∼32% 被消耗在不与计算重叠的通信上。为尽量减少这部分突出的通信延迟以及其他固有的规模化低效问题，我们提出了一个敏捷的性能建模框架 MAD-Max。该框架旨在优化并行化策略，并促进软硬件协同设计的机会。通过将 MAD-Max 应用于最先进 GPU 集群上的一系列真实大规模机器学习模型，我们分别展示了预训练最高 2.24×、推理场景最高 5.27× 的潜在吞吐量提升。

## 英文关键词

Distributed Training; Distributed Inference; Machine Learning; Data Center; GPU; Performance Model; Simulator; Parallelization; Hardware-Software Co-Design

## 中文关键词

分布式训练；分布式推理；机器学习；数据中心；GPU；性能模型；模拟器；并行化；软硬件协同设计

[返回 Session 6C](index.md) · [ISCA 2024 主页](../index.md)
