---
title: "SlimSLAM: An Adaptive Runtime for Visual-Inertial Simultaneous Localization and Mapping"
description: "ASPLOS 2024 · Session 8C · SlimSLAM：面向视觉惯性同时定位与建图的自适应运行时"
tags:
  - "ASPLOS2024"
  - "Data-aware computing"
  - "Online hyperparameter tuning"
  - "Computer vision"
---

# SlimSLAM: An Adaptive Runtime for Visual-Inertial Simultaneous Localization and Mapping

**中文标题：** SlimSLAM：面向视觉惯性同时定位与建图的自适应运行时

**所属 Session：** [Session 8C](index.md) · [ASPLOS 2024](../index.md)

**作者：** Armand Behroozi, Yuxiang Chen, Vlad Fruchter, Lavanya Subramanian, Sriseshan Srikanth, Scott Mahlke

**来源：** ASPLOS 2024 第 3 卷，pp. 900–915；[DOI](https://doi.org/10.1145/3620666.3651361)

## 英文摘要

Simultaneous localization and mapping (SLAM) algorithms track an agent’s movements through an unknown environment. SLAM must be fast and accurate to avoid adverse effects such as motion sickness in AR/VR headsets and navigation errors in autonomous robots and drones. However, accurate SLAM is computationally expensive and target platforms are often highly constrained. Therefore, to maintain real-time functionality, designers must either pay a large up-front cost to design specialized accelerators or reduce the algorithm’s functionality, resulting in poor pose estimation. We find that most SLAM algorithms are statically configured for the worst-case input and mismanage their computation budget. Thus, we present SlimSLAM, a domain-specific runtime scheduler which adapts SLAM algorithmic parameters based on input needs, minimizing computation while maintaining accuracy. SlimSLAM exploits information from a SLAM algorithm’s state to detect and adjust over-provisioned parameters in real-time. We demonstrate SlimSLAM on the state-of-the-art real-time visual-inertial SLAM algorithm: HybVIO. We show that SlimSLAM is able to provide speedups up to 5.4× on the EuRoC, TUM-VI Room, and Monado VR datasets and outperforms other adaptive approaches on average by 2.3×-1.3× with iso-accuracy. This enables more accurate SLAM on constrained computation platforms such as the Raspberry Pi 4 (RPi4) where SlimSLAM is faster and more accurate than both HybVIO’s static RPi4 configuration as well as other SLAM algorithms.

## 中文摘要

同时定位与建图（SLAM）算法跟踪智能体在未知环境中的运动。SLAM 必须快速且准确，以避免诸如 AR/VR 头显中的晕动症以及自主机器人和无人机中的导航错误等不良影响。然而，精确的 SLAM 计算代价高昂，而目标平台往往高度受限。因此，为保持实时功能，设计者要么必须付出高昂的前期成本来设计专用加速器，要么降低算法功能，导致位姿估计质量下降。我们发现大多数 SLAM 算法针对最坏情况输入进行静态配置，并且对计算预算管理不当。因此，我们提出 SlimSLAM，一种领域特定的运行时调度器，它根据输入需求自适应调整 SLAM 算法参数，在保持精度的同时最小化计算量。SlimSLAM 利用 SLAM 算法状态中的信息，实时检测并调整过度配置的参数。我们在最先进的实时视觉惯性 SLAM 算法 HybVIO 上演示了 SlimSLAM。我们表明，SlimSLAM 在 EuRoC、TUM-VI Room 和 Monado VR 数据集上可提供最高 5.4× 的加速，并在等精度下平均以 2.3×-1.3× 优于其他自适应方法。这使得在 Raspberry Pi 4（RPi4）等受限计算平台上实现更精确的 SLAM 成为可能——在 RPi4 上，SlimSLAM 比 HybVIO 的静态 RPi4 配置以及其他 SLAM 算法都更快且更准确。

## 英文关键词

Data-aware computing ; Online hyperparameter tuning ; Computer vision

## 中文关键词

数据感知计算；在线超参数调优；计算机视觉

[返回 Session 8C](index.md) · [ASPLOS 2024 主页](../index.md)