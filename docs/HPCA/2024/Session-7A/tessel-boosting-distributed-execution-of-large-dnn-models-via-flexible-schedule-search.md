---
title: "Tessel: Boosting Distributed Execution of Large DNN Models via Flexible Schedule Search"
description: "HPCA 2024 · Distributed DNN & Training"
tags:
  - "HPCA2024"
  - "Distributed DNN & Training"
---

# Tessel: Boosting Distributed Execution of Large DNN Models via Flexible Schedule Search

**作者：** Zhiqi Lin, Guanbin Xu, Cheng Li（University of Science and Technology of China）；Youshan Miao, Olli Saarikivi, Saeed Maleki, Fan Yang（Microsoft Research）

**会议：** HPCA 2024，pp. 803–816；[DOI](https://doi.org/10.1109/HPCA57654.2024.00067)

---

## 中文标题

Tessel：通过灵活的调度搜索提升大型 DNN 模型的分布式执行

## 英文摘要

Increasingly complex and diverse deep neural network (DNN) models necessitate distributing the execution across multiple devices for training and inference tasks, and also require carefully planned schedules for performance. However, existing practices often rely on predefined schedules that may not fully exploit the benefits of emerging diverse model-aware operator placement strategies. Handcrafting high-efficiency schedules can be challenging due to the large and varying schedule space. This paper presents Tessel, an automated system that searches for efficient schedules for distributed DNN training and inference for diverse operator placement strategies. To reduce search costs, Tessel leverages the insight that the most efficient schedules often exhibit repetitive pattern (repetend) across different data inputs. This leads to a two-phase approach: repetend construction and schedule completion. By exploring schedules for various operator placement strategies, Tessel significantly improves both training and inference performance. Experiments with representative DNN models demonstrate that Tessel achieves up to 5.5× training performance speedup and up to 38% inference latency reduction.

## 中文摘要

日益复杂多样的深度神经网络（DNN）模型，使得训练与推理任务必须把执行分布到多台设备上，并需要精心规划的调度以保证性能。然而，现有实践往往依赖预定义调度，未必能充分发挥新近出现的多样化、模型感知算子放置策略的效益。由于调度空间庞大且多变，手工设计高效调度颇具挑战。本文提出 Tessel——一个自动化系统，可为多种算子放置策略搜索高效的分布式 DNN 训练与推理调度。为降低搜索成本，Tessel 利用这样一个洞见：最高效的调度往往在不同数据输入之间呈现出重复模式（repetend）。由此形成两阶段方法：重复模式构造与调度补全。通过为各种算子放置策略探索调度，Tessel 显著提升了训练与推理性能。使用代表性 DNN 模型的实验表明，Tessel 最高取得 5.5× 的训练性能加速与最高 38% 的推理时延降低。

## 英文关键词

Distributed systems; Large Language Models (LLM); Machine learning Systems

## 中文关键词

分布式系统；大语言模型；机器学习系统

[返回 Session 7A](index.md) · [HPCA 2024 主页](../index.md)
