---
title: "ParvaGPU: Efficient Spatial GPU Sharing for Large-Scale DNN Inference in Cloud Environments"
description: "SC 2024 · GPU Optimizations for ML · ParvaGPU：面向云环境大规模 DNN 推理的高效空间 GPU 共享"
tags:
  - "SC2024"
  - "Accelerators"
  - "Artificial Intelligence/Machine Learning"
  - "Cloud Computing"
---

# ParvaGPU: Efficient Spatial GPU Sharing for Large-Scale DNN Inference in Cloud Environments

**中文标题：** ParvaGPU：面向云环境大规模 DNN 推理的高效空间 GPU 共享

**所属 Session：** [GPU Optimizations for ML](index.md) · [SC 2024](../index.md)

**作者：** Munkyu Lee, Sihoon Seong, Minki Kang, Jihyuk Lee, Gap-Joo Na, In-Geol Chun, Dimitrios Nikolopoulos, Cheol-Ho Hong PARALLEL PROGRAMMING FRAMEWORKS, LIBRARIES AND RUNTIMES

**来源：** SC 2024，pp. 658–671；[DOI](https://doi.org/10.1109/SC41406.2024.00048)

## 英文摘要

In cloud environments, GPU-based deep neural network (DNN) inference servers are required to meet the Service Level Objective (SLO) latency for each workload under a specified request rate, while also minimizing GPU resource consumption. However, previous studies have not fully achieved this objective. In this paper, we propose ParvaGPU, a technology that facilitates spatial GPU sharing for large-scale DNN inference in cloud computing. ParvaGPU integrates NVIDIA’s Multi-Instance GPU (MIG) and Multi-Process Service (MPS) technologies to enhance GPU utilization, with the goal of meeting the diverse SLOs of each workload and reducing overall GPU usage. Specifically, ParvaGPU addresses the challenges of minimizing underutilization within allocated GPU space partitions and external fragmentation in combined MIG and MPS environments. We conducted our assessment on multiple A100 GPUs, evaluating 11 diverse DNN workloads with varying SLOs. Our evaluation revealed no SLO violations and a significant reduction in GPU usage compared to state-of-the-art frameworks.

## 中文摘要

在云环境中，基于 GPU 的深度神经网络（DNN）推理服务器需要在给定请求率下满足每个工作负载的服务等级目标（SLO）延迟，同时尽可能减少 GPU 资源消耗。然而，已有研究尚未完全实现这一目标。本文提出 ParvaGPU，一种在云计算中为大规模 DNN 推理实现空间 GPU 共享的技术。ParvaGPU 融合 NVIDIA 的多实例 GPU（MIG）与多进程服务（MPS）技术以提升 GPU 利用率，目标是满足各工作负载不同的 SLO 并降低整体 GPU 使用量。具体而言，ParvaGPU 解决了在 MIG 与 MPS 组合环境下最小化已分配 GPU 空间分区内部利用率不足以及外部碎片这两大挑战。我们在多块 A100 GPU 上开展了评估，测试了 11 个具有不同 SLO 的 DNN 工作负载。评估结果显示没有出现 SLO 违规，且与最先进框架相比 GPU 使用量显著降低。

## 英文关键词

Spatial GPU sharing, DNN inference, cloud computing

## 中文关键词

空间 GPU 共享；DNN 推理；云计算

[返回 GPU Optimizations for ML](index.md) · [SC 2024 主页](../index.md)
