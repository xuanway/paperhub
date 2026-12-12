---
title: "Learn-by-Compare: Analog Performance Prediction using Contrastive Regression with Design Knowledge"
description: "DAC 2024 · AI for Analog Synthesis · Learn-by-Compare：基于设计知识对比回归的模拟性能预测"
tags:
  - "DAC2024"
  - "Contrastive Regression"
  - "Analog Performance Modeling"
  - "Data Augmentation"
---

# Learn-by-Compare: Analog Performance Prediction using Contrastive Regression with Design Knowledge

**中文标题：** Learn-by-Compare：基于设计知识对比回归的模拟性能预测

**所属 Session：** [AI for Analog Synthesis](index.md) · [DAC 2024](../index.md)

**作者：** Zihu Wang, Karthik Somayaji N.S., Peng Li

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a318；[DOI](https://doi.org/10.1145/3649329.3657342)

## 英文摘要

∗Both authors contributed equally to this research. popular for approximating analog circuit performance, offering rapid performance modeling and prediction. [3] use polynomial fitting on the simulation data to obtain regression models capable of predicting new performance values. The work by [7] builds simple circuit performance models using neural networks for analog performance modeling. [9] use graph representations in conjunction with neural networks to use topological information for efficient performance modeling. However, the effectiveness of these large neural network-based models heavily relies on the availability of high-quality training data. With limited data, issues like overfitting can lead to inaccurate predictions. This underscores the need for analog performance modeling tools that require minimal high-accuracy labeled data and ensure quick inference. In this paper, we introduce a novel analog performance modeling approach Learn-by-Compare , where latent representation learning is performed to ease the regression learning from sparse simulation data. In addition, we propose GS-DA and LS-DA , two novel analog data augmentation techniques for generating analog data from the existing dataset by analog design knowledge. Furthermore, the proposed augmentations are integrated into Learn-by-Compare to achieve state-of-the-art performance in analog performance modeling relying on limited data. The key contributions of this work are as follows: 1. Propose a novel contrastive regression approach for analog performance modeling, emphasizing capturing the continuous nature of analog data in a latent representation space. 2. Design a novel global sizing data augmentation technique (GS-DA ) for generating analog data and corresponding performance, utilizing analog design principles, particularly simple analog scaling rules, to identify long-range correlations in the analog sizing space. 3. Introduce a local sizing data augmentation technique (LS-DA ) that generates supplementary sizing data by exploiting the continuous nature of analog performance concerning sizing variations. 4. Experiment on benchmark circuits and evaluate LbC by various analog performance modeling tasks, which reveal significant improvements in accuracy over conventional baseline methods. This paper introduces Learn-by-Compare (LbC), a novel ap- proach for analog performance modeling by employing semisupervised contrastive regression. LbC employs a deep neu- ral network encoder to come up with latent representations of sizing solutions by comparing similarity/dissimilarity of the underlying performance. Leveraging two levels of tran- sistor level sizing data augmentation (DA), namely LS-DA and GS-DA, LbC produces new data samples by employing design knowledge. Experimental results highlight LbC's su- perior predictive accuracy compared to traditional regression methods. Offering a streamlined semi-supervised learning methodology, LbC effectively incorporates simple design knowledge and representation learning for efficient analog performance modeling.

## 中文摘要

……在近似模拟电路性能方面广受欢迎，可提供快速的性能建模与预测。[3] 对仿真数据使用多项式拟合，获得能够预测新性能值的回归模型。[7] 的工作使用神经网络构建简单的电路性能模型，用于模拟性能建模。[9] 将图表示与神经网络相结合，利用拓扑信息实现高效的性能建模。然而，这些大型神经网络模型的有效性在很大程度上依赖于高质量训练数据的可得性。在数据有限的情况下，过拟合等问题会导致预测不准确。这凸显了对仅需少量高精度标注数据、并能确保快速推理的模拟性能建模工具的需求。本文提出一种新颖的模拟性能建模方法 Learn-by-Compare，其中进行潜在表示学习，以缓解从稀疏仿真数据中进行回归学习的难度。此外，我们提出 GS-DA 与 LS-DA 两种新颖的模拟数据增强技术，利用模拟设计知识从现有数据集中生成模拟数据。进一步地，所提出的增强技术被集成到 Learn-by-Compare 中，以在依赖有限数据的模拟性能建模中取得最先进的性能。本工作的主要贡献如下：1. 提出一种新颖的用于模拟性能建模的对比回归方法，强调在潜在表示空间中捕捉模拟数据的连续特性。2. 设计一种新颖的全局尺寸数据增强技术（GS-DA），用于生成模拟数据及其对应性能，该技术利用模拟设计原理，特别是简单的模拟缩放规则，来识别模拟尺寸空间中的长程相关性。3. 引入一种局部尺寸数据增强技术（LS-DA），通过利用模拟性能相对于尺寸变化的连续特性来生成补充的尺寸数据。4. 在基准电路上进行实验，并通过多种模拟性能建模任务评估 LbC，结果显示其相较传统基线方法在精度上有显著提升。本文提出 Learn-by-Compare（LbC），一种通过半监督对比回归进行模拟性能建模的新颖方法。LbC 采用深度神经网络编码器，通过比较潜在性能的相似/不相似性来获得尺寸解的潜在表示。借助两级晶体管级尺寸数据增强（DA），即 LS-DA 与 GS-DA，LbC 利用设计知识生成新的数据样本。实验结果突出了 LbC 相较传统回归方法更优越的预测精度。LbC 提供了一种简化的半监督学习方法，有效融合了简单的设计知识与表示学习，从而实现高效的模拟性能建模。

## 英文关键词

Contrastive Regression ; Analog Performance Modeling ; Data Augmentation ; Latent Representation Learning ; Semi-supervised Learning

## 中文关键词

对比回归；模拟性能建模；数据增强；潜在表示学习；半监督学习

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
