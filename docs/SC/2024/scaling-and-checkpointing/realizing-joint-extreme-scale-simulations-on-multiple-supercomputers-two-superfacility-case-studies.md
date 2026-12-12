---
title: "Realizing Joint Extreme-Scale Simulations on Multiple Supercomputers - Two Superfacility Case Studies"
description: "SC 2024 · Scaling and Checkpointing · 在多台超级计算机上实现联合极端规模模拟——两项 Superfacility 案例研究"
tags:
  - "SC2024"
  - "Cloud Computing"
  - "Fault-Tolerance, Reliability, Maintainability, and Adaptability"
  - "Heterogeneous Computing"
---

# Realizing Joint Extreme-Scale Simulations on Multiple Supercomputers - Two Superfacility Case Studies

**中文标题：** 在多台超级计算机上实现联合极端规模模拟——两项 Superfacility 案例研究

**所属 Session：** [Scaling and Checkpointing](index.md) · [SC 2024](../index.md)

**作者：** Theresa Pollinger, Alexander Van Craen, Philipp Offenhäuser, Dirk Pflüger

**来源：** SC 2024，pp. 1568–1584；[DOI](https://doi.org/10.1109/SC41406.2024.00104)

## 英文摘要

High-dimensional grid-based simulations serve as both a tool and a challenge in researching various domains. The main challenge of these approaches is the well-known curse of dimensionality, amplified by the need for fine resolutions in high-fidelity applications. The combination technique (CT) provides a straightforward way of performing such simulations while alleviating the curse of dimensionality. Recent work demonstrated the potential of the CT to join multiple systems simultaneously to perform a single high-dimensional simulation. This paper shows how to extend this to three or more systems and addresses some remaining challenges: load balancing on heterogeneous hardware; utilizing compression to maximize the communication bandwidth; efficient I/O management through hardware mapping; and improving memory utilization through algorithmic optimizations. Combining these contributions, we demonstrate the feasibility of the CT for extreme-scale Superfacility scenarios of 46 trillion DOF on two systems and 35 trillion DOF on three systems. Scenarios at these resolutions would be intractable with full-grid solvers (> 1,000 nonillion DOF each).

## 中文摘要

基于网格的高维模拟既是研究多个领域的工具，也是一种挑战。这类方法的主要挑战是众所周知的维数灾难，而在高保真应用中需要精细分辨率又进一步加剧了该问题。组合技术（CT）提供了一种直接的方式来执行此类模拟，同时缓解维数灾难。近期工作展示了 CT 在同时连接多个系统以执行单个高维模拟方面的潜力。本文展示了如何将其扩展到三个或更多系统，并解决若干遗留挑战：异构硬件上的负载均衡；利用压缩以最大化通信带宽；通过硬件映射实现高效的 I/O 管理；以及通过算法优化提高内存利用率。综合这些贡献，我们证明了 CT 在极端规模 Superfacility 场景中的可行性，即在两个系统上实现 46 万亿自由度、在三个系统上实现 35 万亿自由度。若使用全网格求解器（各自需超过 1,000 nonillion 个自由度），这些分辨率的场景将无法求解。

## 英文关键词

coupling HPC systems, large scale, combination technique, multi-level methods, higher-dimensional simulation, plasma turbulence, file transfer

## 中文关键词

耦合 HPC 系统；大规模；组合技术；多层方法；高维模拟；等离子体湍流；文件传输

[返回 Scaling and Checkpointing](index.md) · [SC 2024 主页](../index.md)
