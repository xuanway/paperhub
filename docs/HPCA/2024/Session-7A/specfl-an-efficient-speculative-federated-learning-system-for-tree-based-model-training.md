---
title: "SpecFL: An Efficient Speculative Federated Learning System for Tree-based Model Training"
description: "HPCA 2024 · Distributed DNN & Training"
tags:
  - "HPCA2024"
  - "Distributed DNN & Training"
---

# SpecFL: An Efficient Speculative Federated Learning System for Tree-based Model Training

**作者：** Yuhui Zhang, Lutan Zhao, Cheng Che, Dan Meng, Rui Hou（Key Laboratory of Cyberspace Security Defense, Institute of Information Engineering, CAS / School of Cyber Security, University of Chinese Academy of Sciences）；XiaoFeng Wang（Indiana University Bloomington）

**会议：** HPCA 2024，pp. 817–831；[DOI](https://doi.org/10.1109/HPCA57654.2024.00068)

---

## 中文标题

SpecFL：面向树形模型训练的高效推测式联邦学习系统

## 英文摘要

Federated tree-based models are popular in many real-world applications owing to their high accuracy and good interpretability. However, the classical synchronous method causes inefficient federated tree model training due to tree node dependencies. Inspired by speculative execution techniques in modern high-performance processors, this paper proposes SpecFL, a novel and efficient speculative federated learning system. Instead of simply waiting, SpecFL optimistically predicts the outcome of the prior tree node. By resolving tree node dependencies with a split point predictor, the training tasks of child tree nodes can be executed speculatively in advance via separate threads. This speculation enables cross-layer concurrent training, thus significantly reducing the waiting time. Furthermore, we propose a greedy speculation policy to exploit speculative training for deeper inter-layer concurrent training and an eager rollback mechanism for lossless model quality. We implement SpecFL and evaluate its efficiency in a real-world federated learning setting with six public datasets. The evaluation results demonstrate that SpecFL can be 2.08-3.33× and 2.14-3.44× faster than the state-of-the-art GBDT and RF implementations, respectively.

## 中文摘要

基于树的联邦模型因其高精度与良好的可解释性，在许多真实应用中广受欢迎。然而，经典的同步方法因树节点依赖关系导致联邦树模型训练效率低下。受现代高性能处理器中推测执行技术的启发，本文提出 SpecFL——一种新颖高效的推测式联邦学习系统。SpecFL 不再单纯等待，而是乐观地预测前序树节点的结果。借助分裂点预测器化解树节点依赖，子节点的训练任务可通过独立线程提前推测执行。这种推测实现了跨层并发训练，从而显著减少等待时间。此外，我们提出贪婪推测策略，进一步利用推测训练实现更深层的层间并发训练，并提出即时回滚机制以保证模型质量无损。我们实现了 SpecFL，并在包含六个公开数据集的真实联邦学习环境中评估其效率。评估结果表明，SpecFL 相比最先进的 GBDT 与 RF 实现分别快 2.08–3.33× 与 2.14–3.44×。

## 英文关键词

Federated Learning; Tree-based Model; Speculative Training

## 中文关键词

联邦学习；树形模型；推测式训练

[返回 Session 7A](index.md) · [HPCA 2024 主页](../index.md)
