---
title: "ScheMoE: An Extensible Mixture-of-Experts Distributed Training System with Tasks Scheduling"
description: "EuroSys 2024 · Session C · ScheMoE：具备任务调度的可扩展混合专家分布式训练系统"
tags:
  - "EuroSys2024"
  - "Distributed Deep Learning"
  - "Large Language Model"
  - "Mixture-of-Experts"
---

# ScheMoE: An Extensible Mixture-of-Experts Distributed Training System with Tasks Scheduling

**中文标题：** ScheMoE：具备任务调度的可扩展混合专家分布式训练系统

**所属 Session：** [Session C](index.md) · [EuroSys 2024](../index.md)

**作者：** Shaohuai Shi（Harbin Institute of Technology, Shenzhen）；Xinglin Pan（The Hong Kong University of Science and Technology (Guangzhou)）；Qiang Wang（Harbin Institute of Technology, Shenzhen）；Chengjian Liu（Shenzhen Technology University）；Xiaozhe Ren, Zhongzhe Hu, Yu Yang（Huawei Central Research Institute, Huawei Technologies）；Bo Li（The Hong Kong University of Science and Technology）；Xiaowen Chu（The Hong Kong University of Science and Technology (Guangzhou)）

**来源：** EuroSys 2024，pp. 236–249；[DOI](https://doi.org/10.1145/3627703.3650083)

## 英文摘要

In recent years, large-scale models can be easily scaled to trillions of parameters with sparsely activated mixture-of-experts (MoE), which significantly improves the model quality while only requiring a sub-linear increase in computational costs. However, MoE layers require the input data to be dynamically routed to a particular GPU for computing during distributed training. The highly dynamic property of data routing and high communication costs in MoE make the training system low scaling efficiency on GPU clusters. In thiswork, we propose an extensible and efficient MoE training system, Sche MoE, which is equipped with several features. 1) Sche MoE provides a generic scheduling framework that allows the communication and computation tasks in training MoE models to be scheduled in an optimal way. 2) Sche MoE integrates our proposed novel all-to-all collective which better utilizes intra- and inter-connect bandwidths. 3) Sche MoE supports easy extensions of customized all-to-all collectives and data compression approaches while enjoying our scheduling algorithm. Extensive experiments are conducted on a 32-GPU cluster and the results show that Sche MoE outperforms existing state-of-the-art MoE systems, Tutel and Faster-MoE, by 9%-30%.

## 中文摘要

近年来，借助稀疏激活的混合专家（MoE）机制，大规模模型可以轻易扩展到数万亿参数，在仅带来次线性计算开销增长的同时显著提升模型质量。然而在分布式训练中，MoE 层需要把输入数据动态路由到特定 GPU 上计算。数据路由的高度动态特性与 MoE 中的高昂通信开销，使得训练系统在 GPU 集群上的扩展效率偏低。本文提出一个可扩展且高效的 MoE 训练系统 ScheMoE，具备多项特性：1）ScheMoE 提供通用的调度框架，使训练 MoE 模型时的通信与计算任务能够以最优方式被调度；2）ScheMoE 集成作者提出的新型 all-to-all 集合通信，更好地利用节点内与节点间互连带宽；3）ScheMoE 支持便捷扩展自定义的 all-to-all 集合通信与数据压缩方法，同时仍可受益于其调度算法。作者在 32 卡 GPU 集群上开展了大量实验，结果表明 ScheMoE 相较现有最先进的 MoE 系统 Tutel 与 Faster-MoE 领先 9%–30%。

## 英文关键词

Distributed Deep Learning; Large Language Model; Mixture-of-Experts; Scheduling

## 中文关键词

分布式深度学习；大语言模型；混合专家；调度

[返回 Session C](index.md) · [EuroSys 2024 主页](../index.md)
