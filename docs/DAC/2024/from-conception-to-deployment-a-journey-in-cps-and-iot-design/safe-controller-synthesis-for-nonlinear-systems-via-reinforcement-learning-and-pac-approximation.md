---
title: "Safe Controller Synthesis for Nonlinear Systems via Reinforcement Learning and PAC Approximation"
description: "DAC 2024 · From Conception to Deployment, a Journey in CPS and IoT Design · 基于强化学习与 PAC 近似的非线性系统安全控制器综合"
tags:
  - "DAC2024"
  - "Formal verification"
  - "Controller synthesis"
  - "Reinforcement learning"
---

# Safe Controller Synthesis for Nonlinear Systems via Reinforcement Learning and PAC Approximation

**中文标题：** 基于强化学习与 PAC 近似的非线性系统安全控制器综合

**所属 Session：** [From Conception to Deployment, a Journey in CPS and IoT Design](index.md) · [DAC 2024](../index.md)

**作者：** Xia Zeng, Banglong Liu, Zhenbing Zeng, Zhiming Liu, Zhengfeng Yang

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a283；[DOI](https://doi.org/10.1145/3649329.3657332)

## 英文摘要

Controller synthesis for nonlinear systems is an important research issue. Deep Neural Network (DNN) control policies obtained through reinforcement learning (RL), though exhibiting good performance in simulations, cannot be applied to safety-critical systems for lack of formal guarantee. To address this, this paper considers fully utilizing the advantages of RL for complex control tasks to obtain a well-performing DNN controller. Then, using PAC (Probably Approximately Correct) techniques, a polynomial surrogate controller with probabilistically controllable approximation error is obtained. Finally, the safety of the control system under the designed polynomial controller is verified using barrier certificate generation. Experiments demonstrate the effectiveness of our method in generating controllers with safety guarantees for systems with high dimensions and degrees.

## 中文摘要

非线性系统的控制器综合是一个重要的研究问题。通过强化学习（RL）获得的深度神经网络（DNN）控制策略虽然在仿真中表现良好，但由于缺乏形式化保证，无法应用于安全关键系统。为此，本文考虑充分利用 RL 在复杂控制任务中的优势，以获得性能良好的 DNN 控制器。随后，利用 PAC（可能近似正确）技术，获得一个具有概率上可控逼近误差的多项式替代控制器。最后，通过生成屏障证书（barrier certificate）验证所设计多项式控制器下控制系统的安全性。实验表明，我们的方法在为高维度、高次数的系统生成带安全保证的控制器方面是有效的。

## 英文关键词

Formal verification ; Controller synthesis ; Reinforcement learning ; Probably Approximately Correct ; Barrier certificate

## 中文关键词

形式化验证；控制器综合；强化学习；可能近似正确（PAC）；屏障证书

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
