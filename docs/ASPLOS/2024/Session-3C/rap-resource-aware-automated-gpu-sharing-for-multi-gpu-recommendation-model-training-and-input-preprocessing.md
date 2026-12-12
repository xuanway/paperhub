---
title: "RAP: Resource-aware Automated GPU Sharing for Multi-GPU Recommendation Model Training and Input Preprocessing"
description: "ASPLOS 2024 · Session 3C · RAP：面向多 GPU 推荐模型训练与输入预处理的资源感知自动 GPU 共享"
tags:
  - "ASPLOS2024"
  - "Deep learning recommendation models"
  - "AI training systems"
  - "Input Preprocessing"
---

# RAP: Resource-aware Automated GPU Sharing for Multi-GPU Recommendation Model Training and Input Preprocessing

**中文标题：** RAP：面向多 GPU 推荐模型训练与输入预处理的资源感知自动 GPU 共享

**所属 Session：** [Session 3C](index.md) · [ASPLOS 2024](../index.md)

**作者：** Zheng Wang, Yuke Wang, Jiaqi Deng, Da Zheng, Ang Li, Yufei Ding

**来源：** ASPLOS 2024 第 2 卷，pp. 964–979；[DOI](https://doi.org/10.1145/3620665.3640406)

## 英文摘要

Ensuring high-quality recommendations for newly onboarded users requires the continuous retraining of Deep Learning Recommendation Models (DLRMs) with freshly generated data. To serve the online DLRM retraining, existing solutions use hundreds of CPU computing nodes designated for input preprocessing, causing significant power consumption that surpasses even the power usage of GPU trainers. To this end, we propose RAP, an end-to-end DLRM training framework that supports Resource-aware Automated GPU sharing for DLRM input Preprocessing and Training. The core idea of RAP is to accurately capture the remaining GPU computing resources during DLRM training for input preprocessing, achieving superior training efficiency without requiring additional resources. Specifically, RAP utilizes a co-running cost model to efficiently assess the costs of various input preprocessing operations, and it implements a resource-aware horizontal fusion technique that adaptively merges smaller kernels according to GPU availability, circumventing any interference with DLRM training. In addition, RAP leverages a heuristic searching algorithm that jointly optimizes both the input preprocessing graph mapping and the co-running schedule to maximize the end-to-end DLRM training throughput. The comprehensive evaluation shows that RAP achieves 1.99× speedup on average over the sequential GPU-based DLRM input preprocessing baseline. In addition, the end-to-end training throughput of RAP is only 3.24% lower than the ideal case, which has no input preprocessing overhead.

## 中文摘要

为新注册用户确保高质量的推荐，需要用新生成的数据持续重训练深度学习推荐模型（DLRM）。为支撑在线 DLRM 重训练，现有方案使用数百个专门用于输入预处理的 CPU 计算节点，导致显著的功耗，甚至超过 GPU 训练器的功耗。为此，我们提出 RAP，一个端到端的 DLRM 训练框架，支持面向 DLRM 输入预处理与训练的资源感知自动 GPU 共享。RAP 的核心思想是在 DLRM 训练期间准确捕捉剩余的 GPU 计算资源用于输入预处理，从而在不需额外资源的情况下取得更高的训练效率。具体而言，RAP 利用一个共运行代价模型来高效评估各种输入预处理操作的开销，并实现了一种资源感知的水平融合技术，根据 GPU 可用性自适应地合并较小的 kernel，从而避开对 DLRM 训练的任何干扰。此外，RAP 采用启发式搜索算法，联合优化输入预处理图映射与共运行调度，以最大化端到端 DLRM 训练吞吐。全面的评估表明，RAP 相比基于 GPU 的顺序 DLRM 输入预处理基线平均取得 1.99× 加速。此外，RAP 的端到端训练吞吐仅比没有输入预处理开销的理想情况低 3.24%。

## 英文关键词

Deep learning recommendation models ; AI training systems ; Input Preprocessing

## 中文关键词

深度学习推荐模型；AI 训练系统；输入预处理

[返回 Session 3C](index.md) · [ASPLOS 2024 主页](../index.md)