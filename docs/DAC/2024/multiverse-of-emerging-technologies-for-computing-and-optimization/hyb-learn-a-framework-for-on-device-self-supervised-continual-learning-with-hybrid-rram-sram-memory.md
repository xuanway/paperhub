---
title: "Hyb-Learn: A Framework for On-Device Self-Supervised Continual Learning with Hybrid RRAM/SRAM Memory"
description: "DAC 2024 · Multiverse of Emerging Technologies for Computing and Optimization · Hyb-Learn：基于混合 RRAM/SRAM 存储的端侧自监督持续学习框架"
tags:
  - "DAC2024"
  - "on-device continual learning"
  - "hybrid RRAM/SRAM memory"
  - "catastrophic forgetting"
---

# Hyb-Learn: A Framework for On-Device Self-Supervised Continual Learning with Hybrid RRAM/SRAM Memory

**中文标题：** Hyb-Learn：基于混合 RRAM/SRAM 存储的端侧自监督持续学习框架

**所属 Session：** [Multiverse of Emerging Technologies for Computing and Optimization](index.md) · [DAC 2024](../index.md)

**作者：** Fan Zhang, Li Yang, Deliang Fan

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a180；[DOI](https://doi.org/10.1145/3649329.3657389)

## 英文摘要

While RRAM crossbar-based In-Memory Computing (IMC) has proven highly effective in accelerating Deep Neural Networks (DNNs) inference, RRAM-based on-device training is less explored due to its high energy consumption of weight re-programming and cells' low endurance problem. Besides, emerging trends indicate a need for on-device continual learning which sequentially acquires knowledge from multiple tasks to enhance user's experiences and eliminate data privacy concerns. However, learning on each new task leads to forgetting prior learned knowledge on prior tasks, which is known as catastrophic forgetting. To address these challenges, we are the first to propose a novel training framework, Hyb-Learn, for enabling on-device continual learning with a hybrid RRAM/SRAM IMC architecture design. Specifically, when training each new arriving task, our approach first partitions the model into two groups based on the proposed task-correlated PE-wise correlation to freeze or re-training, and correspondingly mapping to RRAM and SRAM, respectively. In practice, the RRAM stores frozen weights with strong task correlation to prior tasks to eliminate the high cost of weight reprogramming issue of RRAM, while the SRAM stores the remaining weights that will be updated. Furthermore, to maximize the freezing ratio for improving training efficiency while maintaining accuracy and mitigating catastrophic forgetting, we incorporate self-supervised learning algorithms that are initialized from a pre-trained model for training each new task.

## 中文摘要

尽管基于 RRAM 交叉阵列的存内计算（IMC）已被证明在加速深度神经网络（DNN）推断方面极为有效，但基于 RRAM 的端侧训练却由于权重重编程的高能耗以及单元的低耐久性问题而较少被探索。此外，新兴趋势表明需要端侧持续学习，即从多个任务中顺序获取知识，以提升用户体验并消除数据隐私顾虑。然而，在每个新任务上学习会导致遗忘先前任务中已学到的知识，这被称为灾难性遗忘。为应对这些挑战，我们首次提出一种新颖的训练框架 Hyb-Learn，通过混合 RRAM/SRAM 的 IMC 架构设计实现端侧持续学习。具体而言，在训练每个新到达的任务时，我们的方法首先基于所提出的任务相关的处理单元（PE）级相关性将模型划分为两组，分别进行冻结或重新训练，并相应地映射到 RRAM 和 SRAM。在实践中，RRAM 存储与先前任务具有强任务相关性的冻结权重，以消除 RRAM 权重重编程开销高的问题；而 SRAM 存储其余将被更新的权重。此外，为在保持精度并缓解灾难性遗忘的同时最大化冻结率以提升训练效率，我们在训练每个新任务时引入了由预训练模型初始化的自监督学习算法。

## 英文关键词

on-device continual learning ; hybrid RRAM/SRAM memory ; catastrophic forgetting ; self-supervised learning ; in-memory computing

## 中文关键词

端侧持续学习；混合 RRAM/SRAM 存储；灾难性遗忘；自监督学习；存内计算

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
