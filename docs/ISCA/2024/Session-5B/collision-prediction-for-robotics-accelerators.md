---
title: "Collision Prediction for Robotics Accelerators"
description: "ISCA 2024 · Session 5B · 面向机器人加速器的碰撞预测"
tags:
  - "ISCA2024"
  - "Robotics"
  - "Hardware acceleration"
  - "Motion planning"
---

# Collision Prediction for Robotics Accelerators

**中文标题：** 面向机器人加速器的碰撞预测

**所属 Session：** [Session 5B](index.md) · [ISCA 2024](../index.md)

**作者：** Deval Shah, Tor M. Aamodt

**来源：** ISCA 2024，pp. 566–581；[DOI](https://doi.org/10.1109/ISCA59077.2024.00048)

## 英文摘要

Motion planning in dynamic environments is an important task for autonomous robotics. Emerging approaches employ neural networks that can learn by observing (e.g., human) experts. Such motion planners react to the environment by continually proposing candidate paths to reach a goal. Some of these candidate paths may be unsafe–i.e., cause collisions. Hence, proposed paths must be checked for safety using collision detection. We observe that 25% −41% of the resulting collision detection queries can be eliminated if we can anticipate which queries will return an unsafe result. We leverage this observation to propose a mechanism, COORD, to predict whether a given robot position (pose) along a proposed path will result in a collision. By prioritizing the detailed evaluation of predicted collisions, COORD enables quickly eliminating invalid paths proposed by neural network and other sampling based motion planners. COORD does this by exploiting the physical spatial locality of different robot poses and using simple hashing and saturating counters. We demonstrate the potential of collision prediction on different computation platforms, including CPU, GPU, and ASIC. We further propose a hardware collision prediction unit (COPU), and integrate it with an existing collision detection accelerator. This results in an average 17.2% −32.1% decrease in number of collision detection queries across different motion planning algorithms and robots. When applied to a state-of-the-art neural motion planner [41], COORD improves performance/watt by 1.23× on average for motion planning queries of varying difficulty levels. Further, we find that the benefits of collision prediction grow as the compute complexity of motion planning queries increases and provides 1.30× improvement in performance/watt in narrow passages and cluttered environments.

## 中文摘要

动态环境中的运动规划（motion planning）是自主机器人领域的一项重要任务。新兴的方法采用能够通过观察（例如人类）专家来进行学习的神经网络。这类运动规划器通过持续不断地提出通向目标的候选路径来对环境作出反应。其中一些候选路径可能是不安全的——也就是说，会导致碰撞（collision）。因此，必须利用碰撞检测（collision detection）对所提出的路径进行安全性检查。我们观察到：如果能够预先判断出哪些查询将会返回不安全的结果，那么由此产生的碰撞检测查询中有 25%–41% 可以被消除。我们利用这一观察提出了一种名为 COORD 的机制，用于预测所提出路径上某一给定的机器人位置（位姿，pose）是否会导致碰撞。通过优先对预测出的碰撞进行详细评估，COORD 能够快速剔除由神经网络以及其它基于采样的运动规划器所提出的无效路径。COORD 实现这一点的方式是利用不同机器人位姿之间在物理空间上的局部性（spatial locality），并使用简单的哈希（hashing）与饱和计数器（saturating counters）。我们在包括 CPU、GPU 与 ASIC 在内的不同计算平台上展示了碰撞预测所具备的潜力。我们进一步提出了一种硬件碰撞预测单元（COPU），并将其与现有的碰撞检测加速器集成在一起。这使得在不同的运动规划算法与不同的机器人上，碰撞检测查询的数量平均减少 17.2%–32.1%。当将其应用于一种最先进的神经运动规划器 [41] 时，对于难度各异的运动规划查询，COORD 平均将每瓦性能（performance/watt）提升 1.23×。此外，我们发现碰撞预测所带来的收益会随着运动规划查询的计算复杂度上升而增大，并在狭窄通道（narrow passages）与杂乱环境（cluttered environments）中提供 1.30× 的每瓦性能提升。

## 英文关键词

Robotics; Hardware acceleration; Motion planning; Collision detection; Collision prediction

## 中文关键词

机器人；硬件加速；运动规划；碰撞检测；碰撞预测

[返回 Session 5B](index.md) · [ISCA 2024 主页](../index.md)
