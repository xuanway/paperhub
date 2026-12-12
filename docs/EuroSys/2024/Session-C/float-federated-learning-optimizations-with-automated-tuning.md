---
title: "FLOAT: Federated Learning Optimizations with Automated Tuning"
description: "EuroSys 2024 · Session C · FLOAT：自动调优的联邦学习优化框架"
tags:
  - "EuroSys2024"
  - "Federated Learning"
  - "Machine Learning Systems"
  - "Resource Management"
---

# FLOAT: Federated Learning Optimizations with Automated Tuning

**中文标题：** FLOAT：自动调优的联邦学习优化框架

**所属 Session：** [Session C](index.md) · [EuroSys 2024](../index.md)

**作者：** Ahmad Faraz Khan（Virginia Tech）；Azal Ahmad Khan（Indian Institute of Technology, Guwahati）；Ahmed M. Abdelmoniem（Queen Mary University of London）；Samuel Fountain（University of Minnesota）；Ali R. Butt（Virginia Tech）；Ali Anwar（University of Minnesota）

**来源：** EuroSys 2024，pp. 200–218；[DOI](https://doi.org/10.1145/3627703.3650081)

## 英文摘要

Federated Learning (FL) has emerged as a powerful approach that enables collaborative distributed model training without the need for data sharing. However, FL grapples with inherent heterogeneity challenges leading to issues such as stragglers, dropouts, and performance variations. Selection of clients to run an FL instance is crucial, but existing strategies introduce biases and participation issues and do not consider resource efficiency. Communication and training acceleration solutions proposed to increase client participation also fall short due to the dynamic nature of system resources. We address these challenges in this paper by designing FLOAT, a novel framework designed to boost FL client resource awareness. FLOAT optimizes resource utilization dynamically for meeting training deadlines, and mitigates stragglers and dropouts through various optimization techniques; leading to enhanced model convergence and improved performance. FLOAT leverages multi-objective Reinforcement Learning with Human Feedback (RLHF) to automate the selection of the optimization techniques and their configurations, tailoring them to individual client resource conditions. Moreover, FLOAT seamlessly integrates into existing FL systems, maintaining non-intrusiveness and versatility for both asynchronous and synchronous FL settings. As per our evaluations, FLOAT increases accuracy by up to 53%, reduces client dropouts by up to 78×, and improves communication, computation, and memory utilization by up to 81×, 44×, and 20× respectively.

## 中文摘要

联邦学习（FL）已成为一种强大的方法，可在无需共享数据的前提下开展协作式分布式模型训练。然而联邦学习面临固有的异构性挑战，带来掉队者、客户端退出以及性能波动等问题。选择哪些客户端来运行某个联邦学习实例至关重要，但现有策略会引入偏差与参与度问题，且未考虑资源效率。为提升客户端参与度而提出的通信与训练加速方案，也因系统资源的动态性而收效有限。本文通过设计 FLOAT——一个旨在增强联邦学习客户端资源感知能力的新颖框架——来应对这些挑战。FLOAT 面向训练截止期限动态优化资源利用，并通过多种优化技术缓解掉队者与客户端退出问题，从而改善模型收敛与整体性能。FLOAT 借助带人类反馈的多目标强化学习（RLHF）来自动选择优化技术及其配置，并针对各客户端的资源状况进行定制。此外，FLOAT 可无缝集成到现有联邦学习系统中，无论异步还是同步设置都保持非侵入性与通用性。据作者评估，FLOAT 将准确率提升最高 53%，将客户端退出减少最多 78×，并将通信、计算与内存利用率分别提升最高 81×、44× 与 20×。

## 英文关键词

Federated Learning; Machine Learning Systems; Resource Management

## 中文关键词

联邦学习；机器学习系统；资源管理

[返回 Session C](index.md) · [EuroSys 2024 主页](../index.md)
