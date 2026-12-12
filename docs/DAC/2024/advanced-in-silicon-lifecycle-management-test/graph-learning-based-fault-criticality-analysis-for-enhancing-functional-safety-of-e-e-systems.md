---
title: "Graph Learning-based Fault Criticality Analysis for Enhancing Functional Safety of E/E Systems"
description: "DAC 2024 · Advanced in Silicon Lifecycle Management & Test · 基于图学习的故障关键性分析以增强 E/E 系统的功能安全"
tags:
  - "DAC2024"
  - "fault criticality analysis"
  - "graph convolutional network"
  - "functional safety"
---

# Graph Learning-based Fault Criticality Analysis for Enhancing Functional Safety of E/E Systems

**中文标题：** 基于图学习的故障关键性分析以增强 E/E 系统的功能安全

**所属 Session：** [Advanced in Silicon Lifecycle Management & Test](index.md) · [DAC 2024](../index.md)

**作者：** Sanjay Das, Shamik Kundu, Pooja Madhusoodhanan, Prasanth Viswanathan Pillai, Rubin Parekhji, Arnab Raha, Suvadeep Banerjee, Suriya Natarajan, Kanad Basu

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a206；[DOI](https://doi.org/10.1145/3649329.3656498)

## 英文摘要

The increasing complexity of Electrical and Electronic (E/E) systems underscores the need for protective measures to ensure functional safety (FuSa) in high-assurance environments. This entails the identification and fortification of vulnerable nodes to enhance system reliability during mission-critical scenarios. Traditionally, the assessment of E/E system reliability has relied on fault injection (FI) techniques and simulations. However, FI faces challenges in coping with escalating design complexity, including resource demands and timing overheads. Furthermore, it falls short in identifying critical components that may lead to functional failures. To address these challenges, we propose a Machine Learning (ML)-based framework for predicting critical nodes in hardware designs. The process begins with constructing a graph from the design netlist, forming the foundation for training a Graph Convolutional Network (GCN). The GCN model utilizes graph node attributes, node labels, and edge connections to learn and predict critical nodes in the circuit. The model furnishes up to 93.7% accuracy in identifying vulnerable circuit nodes during evaluation on diverse designs such as Synchronous Dynamic Random Access Memory (SDRAM) controller, OpenRISC 1200 (OR1200) modules. Furthermore, we incorporate an explainability analysis to interpret individual node predictions. This analysis discerns the critical design factors influencing fault criticality in the design. Moreover, to the best of our knowledge, we, for the first time, perform a regression analysis to generate node criticality scores, quantifying the degrees of criticality, that can enable prioritizing resources towards critical nodes.

## 中文摘要

电子电气（E/E）系统日益增长的复杂度凸显了在高保障环境中确保功能安全（FuSa）所需防护措施的重要性。这需要识别并加固脆弱节点，以提升系统在关键任务场景下的可靠性。传统上，E/E 系统可靠性的评估依赖于故障注入（FI）技术和仿真。然而，FI 在应对不断攀升的设计复杂度方面面临挑战，包括资源需求和时序开销。此外，它在识别可能导致功能失效的关键部件方面存在不足。为应对这些挑战，我们提出了一种基于机器学习（ML）的框架，用于预测硬件设计中的关键节点。该流程首先从设计网表构建图，为训练图卷积网络（GCN）奠定基础。GCN 模型利用图节点属性、节点标签和边连接来学习并预测电路中的关键节点。在同步动态随机存取存储器（SDRAM）控制器、OpenRISC 1200（OR1200）模块等多样设计的评估中，该模型识别脆弱电路节点的准确率最高可达 93.7%。此外，我们引入了可解释性分析以解读单个节点的预测结果。该分析可辨识出影响设计中故障关键性的关键设计因素。而且，据我们所知，我们首次进行了回归分析以生成节点关键性分数，量化关键性程度，从而能够将资源优先投向关键节点。

## 英文关键词

fault criticality analysis ; graph convolutional network ; functional safety ; E/E systems ; fault injection

## 中文关键词

故障关键性分析；图卷积网络；功能安全；E/E 系统；故障注入

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
