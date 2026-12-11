---
title: "E2EMap: End-to-End Reinforcement Learning for CGRA Compilation via Reverse Mapping"
description: "HPCA 2024 · Reconfigurable Architecture & FPGA"
tags:
  - "HPCA2024"
  - "Reconfigurable Architecture & FPGA"
---

# E2EMap: End-to-End Reinforcement Learning for CGRA Compilation via Reverse Mapping

**作者：** Dajiang Liu, Yuxin Xia, Jiaxing Shang, Jiang Zhong（College of Computer Science, Chongqing University）；Peng Ouyang（Beijing TsingMicro Co. Ltd.）；Shouyi Yin（School of Integrated Circuits, Tsinghua University）

**会议：** HPCA 2024，pp. 46–60；[DOI](https://doi.org/10.1109/HPCA57654.2024.00015)

---

## 中文标题

E2EMap：通过逆向映射实现 CGRA 编译的端到端强化学习

## 英文摘要

Coarse-Grained Reconfigurable Arrays (CGRAs) are a promising architecture to cope with the challenges of increasing demand for high performance and high energy efficiency. However, the actual achieved performance of CGRA is highly dependent on the mappers. Traditional mappers use heuristics or combinatorial optimization can hardly learn from past experience, suffering from poor quality and portability. Recently, machine learning has been introduced to partial components in CGRA compilers, leaving other components to traditional heuristics, which is also prone to a sub-optimum. To this end, this paper proposes an end-to-end learning framework, E2EMap, for CGRA mapping that can cover the full mapping process. To reduce the complexity of the learning model, a reverse mapping problem is formulated, where various routing strategies can be thoroughly explored. To solve the problem, policy gradient reinforcement learning is introduced to learn from scratch. Experimental results demonstrate that E2EMap can achieve up to 2.23× mapping quality across different CGRA settings while consuming even less compilation time as compared to state-of-the-art works.

## 中文摘要

粗粒度可重构阵列（CGRA）是应对高性能与高能效需求增长挑战的一种颇具前景的架构。然而，CGRA 实际达到的性能高度依赖于映射器（mapper）。传统映射器采用启发式或组合优化方法，几乎无法从历史经验中学习，存在映射质量差、可移植性弱的问题。近期，已有工作将机器学习引入 CGRA 编译器的部分环节，而其他环节仍交由传统启发式处理，这同样易陷于次优。为此，本文提出端到端学习框架 E2EMap，覆盖 CGRA 映射的全过程。为降低学习模型的复杂度，本文将其构造为逆向映射问题，从而可充分探索各类路由策略。为求解该问题，引入策略梯度强化学习，从头开始学习。实验结果表明，相比当前最先进的工作，E2EMap 在不同 CGRA 配置下可达 2.23× 的映射质量提升，且编译时间更短。

## 英文关键词

CGRA; Compilation; Reinforcement Learning

## 中文关键词

粗粒度可重构阵列；编译；强化学习

[返回 Session 1B](index.md) · [HPCA 2024 主页](../index.md)
