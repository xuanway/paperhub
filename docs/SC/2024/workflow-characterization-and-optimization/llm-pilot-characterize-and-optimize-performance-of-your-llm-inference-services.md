---
title: "LLM-Pilot: Characterize and Optimize Performance of your LLM Inference Services"
description: "SC 2024 · Workflow Characterization and Optimization · LLM-Pilot：刻画并优化你的 LLM 推理服务性能"
tags:
  - "SC2024"
  - "Algorithms"
  - "Artificial Intelligence/Machine Learning"
  - "Data Movement and Memory"
---

# LLM-Pilot: Characterize and Optimize Performance of your LLM Inference Services

**中文标题：** LLM-Pilot：刻画并优化你的 LLM 推理服务性能

**所属 Session：** [Workflow Characterization and Optimization](index.md) · [SC 2024](../index.md)

**作者：** Malgorzata Lazuka, Andreea Anghel, Thomas Parnell

**来源：** SC 2024，pp. 206–223；[DOI](https://doi.org/10.1109/SC41406.2024.00022)

## 英文摘要

As Large Language Models (LLMs) are rapidly growing in popularity, LLM inference services must be able to serve requests from thousands of users while satisfying performance requirements. The performance of an LLM inference service is largely determined by the hardware onto which it is deployed, but understanding of which hardware will deliver on performance requirements remains challenging. In this work we present LLM-Pilot – a first-of-its-kind system for characterizing and predicting performance of LLM inference services. LLM-Pilot performs benchmarking of LLM inference services, under a realistic workload, across a variety of GPUs, and optimizes the service configuration for each considered GPU to maximize performance. Finally, using this characterization data, LLM-Pilot learns a predictive model, which can be used to recommend the most cost-effective hardware for a previously unseen LLM. Compared to existing methods, LLM-Pilot can deliver on performance requirements 33% more frequently, whilst reducing costs by 60% on average.

## 中文摘要

随着大语言模型（LLM）迅速普及，LLM 推理服务必须能够在满足性能要求的同时，服务来自成千上万用户的请求。LLM 推理服务的性能在很大程度上取决于其部署所在的硬件，但要弄清楚哪种硬件能够满足性能要求仍然颇具挑战。在本工作中，我们提出 LLM-Pilot——一个首创的、用于刻画和预测 LLM 推理服务性能的系统。LLM-Pilot 在真实负载下、针对多种 GPU 对 LLM 推理服务进行基准测试，并为所考虑的每块 GPU 优化服务配置以最大化性能。最后，利用这些刻画数据，LLM-Pilot 学习一个预测模型，该模型可为先前未见过的 LLM 推荐最具成本效益的硬件。与现有方法相比，LLM-Pilot 满足性能要求的频率高出 33%，同时平均降低成本 60%。

## 英文关键词

large language models, inference services, performance, benchmarking, prediction

## 中文关键词

大语言模型；推理服务；性能；基准测试；预测

[返回 Workflow Characterization and Optimization](index.md) · [SC 2024 主页](../index.md)
