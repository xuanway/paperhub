---
title: "Go Beyond Black-box Policies: Rethinking the Design of Learning Agent for Interpretable and Verifiable HVAC Control"
description: "DAC 2024 · Empowering Edge Intelligence: When IoT Devices Meet AI · 超越黑盒策略：重新思考面向可解释、可验证 HVAC 控制的学习智能体设计"
tags:
  - "DAC2024"
  - "HVAC control"
  - "model-based reinforcement learning"
  - "decision tree policy"
---

# Go Beyond Black-box Policies: Rethinking the Design of Learning Agent for Interpretable and Verifiable HVAC Control

**中文标题：** 超越黑盒策略：重新思考面向可解释、可验证 HVAC 控制的学习智能体设计

**所属 Session：** [Empowering Edge Intelligence: When IoT Devices Meet AI](index.md) · [DAC 2024](../index.md)

**作者：** Zhiyu An, Xianzhong Ding, Wan Du

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a86；[DOI](https://doi.org/10.1145/3649329.3656234)

## 英文摘要

Recent research has shown the potential of Model-based Reinforcement Learning (MBRL) to enhance energy efficiency of Heating, Ventilation, and Air Conditioning (HVAC) systems. However, existing methods rely on black-box thermal dynamics models and stochastic optimizers, lacking reliability guarantees and posing risks to occupant health. In this work, we overcome the reliability bottleneck by redesigning HVAC controllers using decision trees extracted from existing thermal dynamics models and historical data. Our decision tree-based policies are deterministic, verifiable, interpretable, and more energy-efficient than current MBRL methods. First, we introduce a novel verification criterion for RL agents in HVAC control based on domain knowledge. Second, we develop a policy extraction procedure that produces a verifiable decision tree policy. We found that the high dimensionality of the thermal dynamics model input hinders the efficiency of policy extraction. To tackle the dimensionality challenge, we leverage importance sampling conditioned on historical data distributions, significantly improving policy extraction efficiency. Lastly, we present an offline verification algorithm that guarantees the reliability of a control policy. Extensive experiments show that our method saves 68.4% more energy and increases human comfort gain by 14.8% compared to the state-of-the-art method, in addition to an 1127× reduction in computation overhead. Our code and data are available at https://github.com/ryeii/Veri_HVAC.

## 中文摘要

近期研究表明，基于模型的强化学习（MBRL）具有提升供暖、通风与空调（HVAC）系统能效的潜力。然而，现有方法依赖黑盒热动力学模型和随机优化器，缺乏可靠性保证，并可能对室内人员健康构成风险。在本工作中，我们通过使用从现有热动力学模型和历史数据中提取的决策树重新设计 HVAC 控制器，克服了可靠性瓶颈。我们基于决策树的策略是确定性的、可验证的、可解释的，并且比当前的 MBRL 方法更节能。首先，我们提出一种基于领域知识的 HVAC 控制中 RL 智能体的新型验证准则。其次，我们开发了一种策略提取流程，可生成可验证的决策树策略。我们发现热动力学模型输入的高维性阻碍了策略提取的效率。为应对维度挑战，我们利用以历史数据分布为条件的重要性采样，显著提升了策略提取效率。最后，我们提出一种离线验证算法，以保证控制策略的可靠性。大量实验表明，与当前最优方法相比，我们的方法多节省 68.4% 的能量，并将人体舒适度增益提升 14.8%，此外还使计算开销降低 1127×。我们的代码和数据可在 https://github.com/ryeii/Veri_HVAC 获取。

## 英文关键词

HVAC control ; model-based reinforcement learning ; decision tree policy ; offline verification ; importance sampling

## 中文关键词

HVAC 控制；基于模型的强化学习；决策树策略；离线验证；重要性采样

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
