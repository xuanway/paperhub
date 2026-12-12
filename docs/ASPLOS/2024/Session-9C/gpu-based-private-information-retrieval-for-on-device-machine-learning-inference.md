---
title: "GPU-based Private Information Retrieval for On-Device Machine Learning Inference"
description: "ASPLOS 2024 · Session 9C · 面向端侧机器学习推理的基于 GPU 的隐私信息检索"
tags:
  - "ASPLOS2024"
  - "privacy"
  - "security"
  - "cryptography"
---

# GPU-based Private Information Retrieval for On-Device Machine Learning Inference

**中文标题：** 面向端侧机器学习推理的基于 GPU 的隐私信息检索

**所属 Session：** [Session 9C](index.md) · [ASPLOS 2024](../index.md)

**作者：** Maximilian Lam, Jeff Johnson, Wenjie Xiong, Kiwan Maeng, Udit Gupta, Yang Li, Liangzhen Lai, Ilias Leontiadis, Minsoo Rhu, Hsien-Hsin S. Lee, Vijay Janapa Reddi, Gu-Yeon Wei, David Brooks, Edward Suh

**来源：** ASPLOS 2024 第 1 卷，pp. 197–214；[DOI](https://doi.org/10.1145/3617232.3624855)

## 英文摘要

On-device machine learning (ML) inference can enable the use of private user data on user devices without revealing them to remote servers. However, a pure on-device solution to private ML inference is impractical for many applications that rely on embedding tables that are too large to be stored on-device. In particular, recommendation models typically use multiple embedding tables each on the order of 1-10 GBs of data, making them impractical to store on-device. To overcome this barrier, we propose the use of private information retrieval (PIR) to efficiently and privately retrieve embeddings from servers without sharing any private information. As off-the-shelf PIR algorithms are usually too computationally intensive to directly use for latency-sensitive inference tasks, we 1) propose novel GPU-based acceleration of PIR, and 2) co-design PIR with the downstream ML application to obtain further speedup. Our GPU acceleration strategy improves system throughput by more than 20× over an optimized CPU PIR implementation, and our PIR-ML co-design provides an over 5× additional throughput improvement at fixed model quality. Together, for various on-device ML applications such as recommendation and language modeling, our system on a single V100 GPU can serve up to 100, 000 queries per second—a > 100× throughput improvement over a CPU-based baseline—while maintaining model accuracy.

## 中文摘要

端侧机器学习（ML）推理能够使用用户设备上的私有用户数据而不将其暴露给远程服务器。然而，对于许多依赖过大而无法存储在设备上的嵌入表的应用而言，纯端侧的私有 ML 推理解决方案并不实用。特别是，推荐模型通常使用多个嵌入表，每个都有 1-10 GB 的数据量级，使其无法实际存储在设备上。为克服这一障碍，我们提出使用隐私信息检索（PIR）在不共享任何私有信息的情况下高效且私密地从服务器检索嵌入。由于现成的 PIR 算法通常计算量过大，无法直接用于对延迟敏感的推理任务，我们 1）提出基于 GPU 的新型 PIR 加速方案，2）将 PIR 与下游 ML 应用协同设计以获得进一步加速。我们的 GPU 加速策略相对于优化的 CPU PIR 实现将系统吞吐提升 20 倍以上，而我们的 PIR-ML 协同设计在固定模型质量下额外提供 5 倍以上的吞吐提升。综合来看，对于推荐和语言建模等各种端侧 ML 应用，我们的系统在单块 V100 GPU 上可每秒服务多达 100, 000 次查询——相对于基于 CPU 的基线吞吐提升 > 100 倍——同时保持模型精度。

## 英文关键词

privacy ; security ; cryptography ; machine learning ; GPU ; performance

## 中文关键词

隐私；安全；密码学；机器学习；GPU；性能

[返回 Session 9C](index.md) · [ASPLOS 2024 主页](../index.md)