---
title: "Less is More: Hop-Wise Graph Attention for Scalable and Generalizable Learning on Circuits"
description: "DAC 2024 · AI Paradigms beyond Deep Neural Networks · 少即是多：面向电路上可扩展且可泛化学习的逐跳图注意力"
tags:
  - "DAC2024"
  - "Hop-wise Graph Attention"
  - "Circuit Representation Learning"
  - "Scalability"
---

# Less is More: Hop-Wise Graph Attention for Scalable and Generalizable Learning on Circuits

**中文标题：** 少即是多：面向电路上可扩展且可泛化学习的逐跳图注意力

**所属 Session：** [AI Paradigms beyond Deep Neural Networks](index.md) · [DAC 2024](../index.md)

**作者：** Chenhui Deng, Zichao Yue, Cunxi Yu, Gokce Sarar, Ryan Carey, Rajeev Jain, Zhiru Zhang

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a175；[DOI](https://doi.org/10.1145/3649329.3657386)

## 英文摘要

While graph neural networks (GNNs) have gained popularity for learning circuit representations in various electronic design automation (EDA) tasks, they face challenges in scalability when applied to large graphs and exhibit limited generalizability to new designs. These limitations make them less practical for addressing large-scale, complex circuit problems. In this work we propose HOGA, a novel attention-based model for learning circuit representations in a scalable and generalizable manner. HOGA first computes hopwise features per node prior to model training. Subsequently, the hop-wise features are solely used to produce node representations through a gated self-attention module, which adaptively learns important features among different hops without involving the graph topology. As a result, HOGA is adaptive to various structures across different circuits and can be efficiently trained in a distributed manner. To demonstrate the efficacy of HOGA, we consider two representative EDA tasks: quality of results (QoR) prediction and functional reasoning. Our experimental results indicate that (1) HOGA reduces estimation error over conventional GNNs by 46.76% for predicting QoR after logic synthesis; (2) HOGA improves 10.0% reasoning accuracy over GNNs for identifying functional blocks on unseen gate-level netlists after complex technology mapping; (3) The training time for HOGA almost linearly decreases with an increase in computing resources. Source code of HOGA is freely available at: github.com/cornell-zhang/HOGA.

## 中文摘要

尽管图神经网络（GNNs）在各类电子设计自动化（EDA）任务中用于学习电路表示已广受欢迎，但它们在应用于大图时面临可扩展性挑战，且对新设计的泛化能力有限。这些局限使得它们难以用于解决大规模、复杂的电路问题。本工作提出 HOGA，一种新颖的基于注意力的模型，以可扩展且可泛化的方式学习电路表示。HOGA 首先在模型训练之前为每个节点计算逐跳（hop-wise）特征。随后，逐跳特征仅用于通过门控自注意力模块产生节点表示，该模块在不涉及图拓扑的情况下自适应地学习不同跳之间的重要特征。因此，HOGA 能适应不同电路的多种结构，并且可以高效地以分布式方式训练。为证明 HOGA 的有效性，我们考虑两个代表性的 EDA 任务：结果质量（QoR）预测与功能推理。我们的实验结果表明：（1）对于逻辑综合后的 QoR 预测，HOGA 相较传统 GNN 将估计误差降低了 46.76%；（2）在复杂工艺映射后对未见过的门级网表识别功能模块时，HOGA 相较 GNN 将推理精度提升了 10.0%；（3）HOGA 的训练时间随计算资源增加而近乎线性下降。HOGA 的源代码可在以下地址自由获取：github.com/cornell-zhang/HOGA。

## 英文关键词

Hop-wise Graph Attention ; Circuit Representation Learning ; Scalability ; Quality of Results Prediction ; Functional Reasoning

## 中文关键词

逐跳图注意力；电路表示学习；可扩展性；结果质量预测；功能推理

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
