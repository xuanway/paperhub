---
title: "PreSto: An In-Storage Data Preprocessing System for Training Recommendation Models"
description: "ISCA 2024 · Session 4A · PreSto：一种面向推荐模型训练的存储内数据预处理系统"
tags:
  - "ISCA2024"
  - "Recommendation system"
  - "computational storage device"
  - "near data processing"
---

# PreSto: An In-Storage Data Preprocessing System for Training Recommendation Models

**中文标题：** PreSto：一种面向推荐模型训练的存储内数据预处理系统

**所属 Session：** [Session 4A](index.md) · [ISCA 2024](../index.md)

**作者：** Yunjae Lee, Hyeseong Kim, Minsoo Rhu

**来源：** ISCA 2024，pp. 340–353；[DOI](https://doi.org/10.1109/ISCA59077.2024.00033)

## 英文摘要

Training recommendation systems (RecSys) faces several challenges as it requires the "data preprocessing" stage to preprocess an ample amount of raw data and feed them to the GPU for training in a seamless manner. To sustain high training throughput, state-of-the-art solutions reserve a large fleet of CPU servers for preprocessing which incurs substantial deployment cost and power consumption. Our characterization reveals that prior CPU-centric preprocessing is bottlenecked on feature generation and feature normalization operations as it fails to reap out the abundant inter-/intra-feature parallelism in RecSys preprocessing. PreSto is a storage-centric preprocessing system leveraging In-Storage Processing (ISP), which offloads the bottlenecked preprocessing operations to our ISP units. We show that PreSto outperforms the baseline CPU-centric system with a 9.6× speed-up in end-to-end preprocessing time, 4.3× enhancement in cost-efficiency, and 11.3× improvement in energy efficiency on average for production-scale RecSys preprocessing.

## 中文摘要

训练推荐系统（Recommendation Systems，RecSys）面临若干挑战，因为它要求「数据预处理」（data preprocessing）阶段对大量的原始数据进行预处理，并以无缝的方式将这些数据馈送给 GPU 以供训练。为维持较高的训练吞吐，最先进的解决方案预留了一大批 CPU 服务器专门用于预处理，这带来了可观的部署成本与功耗。我们的刻画分析揭示，先前以 CPU 为中心的预处理在特征生成（feature generation）与特征归一化（feature normalization）操作上成为瓶颈，原因在于它未能充分收获 RecSys 预处理中丰富的特征间/特征内（inter-/intra-feature）并行性。PreSto 是一个以存储为中心的预处理系统，它利用存储内处理（In-Storage Processing，ISP）技术，将处于瓶颈的预处理操作卸载到我们的 ISP 单元上。我们表明，对于生产规模的 RecSys 预处理，PreSto 平均而言在端到端预处理时间上相比以 CPU 为中心的基线系统取得 9.6× 的加速，成本效率提升 4.3×，能效提升 11.3×。

## 英文关键词

Recommendation system; computational storage device; near data processing; neural network

## 中文关键词

推荐系统；计算存储设备；近数据处理；神经网络

[返回 Session 4A](index.md) · [ISCA 2024 主页](../index.md)
