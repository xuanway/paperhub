---
title: "Using Probabilistic Model Rollouts to Boost the Sample Efficiency of Reinforcement Learning for Automated Analog Circuit Sizing"
description: "DAC 2024 · AI for Analog Synthesis · 利用概率模型推演提升自动化模拟电路尺寸设计中强化学习的样本效率"
tags:
  - "DAC2024"
  - "Circuit design automation"
  - "Model based policy optimization"
  - "Twin delayed deep deterministic policy gradient"
---

# Using Probabilistic Model Rollouts to Boost the Sample Efficiency of Reinforcement Learning for Automated Analog Circuit Sizing

**中文标题：** 利用概率模型推演提升自动化模拟电路尺寸设计中强化学习的样本效率

**所属 Session：** [AI for Analog Synthesis](index.md) · [DAC 2024](../index.md)

**作者：** Mohsen Ahmadzadeh, Georges Gielen

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a295；[DOI](https://doi.org/10.1145/3649329.3657335)

## 英文摘要

Despite recent advances in algorithms, such as the use of reinforcement learning, analog circuit sizing optimization remains a challenging task that demands numerous circuit simulations, hence extensive CPU times. This paper introduces the application of Model-Based Policy Optimization (MBPO) to highly boost the sample efficiency of reinforcement learning for analog circuit sizing. This method leverages an ensemble of probabilistic dynamic models to generate short rollouts branched from real data for a fast but extensive exploration of the design space, thereby speeding up the learning process of the reinforcement learning agent and improving its convergence. Integrated in the Twin Delayed DDPG (TD3) algorithm, our new model-based TD3 (MBTD3) approach is validated on analog circuits of different complexity, outperforming the existing model-free TD3 method by achieving power/area-optimal design solutions within up to ∼3x fewer simulations and half the run time. In addition, for larger analog circuits, we present a multi-agent version of MBTD3, in which multiple simultaneous agents use global probabilistic models for sizing the different sub-blocks within the circuit. Demonstrated for a complex data receiver circuit, it surpasses the model-free multi-agent TD3 method with ∼2x less simulations and half the run time. The proposed novel algorithms clearly boost the efficiency of automated analog circuit sizing.

## 中文摘要

尽管诸如强化学习的算法近来取得了进展，模拟电路尺寸优化仍是一项具有挑战性的任务，它需要大量电路仿真，因而消耗大量 CPU 时间。本文引入基于模型的策略优化（Model-Based Policy Optimization，MBPO），以大幅提升强化学习在模拟电路尺寸设计中的样本效率。该方法利用一组概率动态模型集成，从真实数据分支生成短推演（rollout），从而对设计空间进行快速而广泛的探索，加快强化学习智能体的学习过程并改善其收敛性。将上述方法集成到双延迟 DDPG（Twin Delayed DDPG，TD3）算法中，我们提出的新型基于模型的 TD3（MBTD3）方法在不同复杂度的模拟电路上得到验证，相较现有的无模型 TD3 方法，能够在最多减少约 3× 仿真次数、运行时间为一半的情况下获得功率/面积最优的设计解。此外，对于规模更大的模拟电路，我们给出了 MBTD3 的多智能体版本，其中多个同时运行的智能体使用全局概率模型对电路中的不同子模块进行尺寸设计。在复杂的接收机电路上进行演示时，该方法以约 2× 更少的仿真次数和一半的运行时间超越了无模型的多智能体 TD3 方法。所提出的新算法明显提升了自动化模拟电路尺寸设计的效率。

## 英文关键词

Circuit design automation ; Model based policy optimization ; Twin delayed deep deterministic policy gradient ; Analog circuit sizing ; Multi-agent reinforcement learning

## 中文关键词

电路设计自动化；基于模型的策略优化；双延迟深度确定性策略梯度；模拟电路尺寸设计；多智能体强化学习

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
