---
title: "Defending against Adversarial Patches using Dimensionality Reduction"
description: "DAC 2024 · Glitz, Glam, and Binary Jam: A Symphony of New Security Trends for Deep Neural Networks · 利用降维防御对抗补丁攻击"
tags:
  - "DAC2024"
  - "Adversarial patches"
  - "Dimensionality reduction"
  - "Singular Value Decomposition"
---

# Defending against Adversarial Patches using Dimensionality Reduction

**中文标题：** 利用降维防御对抗补丁攻击

**所属 Session：** [Glitz, Glam, and Binary Jam: A Symphony of New Security Trends for Deep Neural Networks](index.md) · [DAC 2024](../index.md)

**作者：** Nandish Chattopadhyay, Amira Guesmi, Muhammad Abdullah Hanif, Bassem Ouni, Muhammad Shafique

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a222；[DOI](https://doi.org/10.1145/3649329.3656501)

## 英文摘要

Adversarial patch-based attacks have shown to be a major deterrent towards the reliable use of machine learning models. These attacks involve the strategic modification of localized patches or specific image areas to deceive trained machine learning models. In this paper, we propose DefensiveDR, a practical mechanism using a dimensionality reduction technique to thwart such patch-based attacks. Our method involves projecting the sample images onto a lower-dimensional space while retaining essential information or variability for effective machine learning tasks. We perform this using two techniques, Singular Value Decomposition and tDistributed Stochastic Neighbor Embedding. We experimentally tune the variability to be preserved for optimal performance as a hyper-parameter. This dimension reduction substantially mitigates adversarial perturbations, thereby enhancing the robustness of the given machine learning model. Our defense is model-agnostic and operates without assumptions about access to model decisions or model architectures, making it effective in both black-box and white-box settings. Furthermore, it maintains accuracy across various models and remains robust against several unseen patch-based attacks. The proposed defensive approach improves the accuracy from 38.8% (without defense) to 66.2% (with defense) when performing LaVAN and GoogleAp attacks, which supersedes that of the prominent state-of-the-art like LGS [19] (53.86%) and Jujutsu [7] (60%).

## 中文摘要

基于对抗补丁的攻击已被证明是机器学习模型可靠使用的一大障碍。此类攻击通过对局部补丁或特定图像区域进行策略性修改来欺骗已训练的机器学习模型。本文提出 DefensiveDR，一种利用降维技术阻止此类基于补丁攻击的实用机制。我们的方法将样本图像投影到低维空间，同时保留对有效机器学习任务而言至关重要的信息或变化性。我们使用两种技术来实施：奇异值分解与 t-分布随机邻域嵌入。我们以超参数的方式通过实验调节所需保留的变化性以获得最优性能。这种降维大幅缓解了对抗扰动，从而增强了给定机器学习模型的鲁棒性。我们的防御与模型无关，且无需假设能够访问模型决策或模型架构，因此在黑盒与白盒设置下均有效。此外，它在各种模型上保持精度，并对多种未见过的基于补丁的攻击保持鲁棒。在执行 LaVAN 与 GoogleAp 攻击时，所提出的防御方法将精度从 38.8%（无防御）提升到 66.2%（有防御），超越了 LGS [19]（53.86%）和 Jujutsu [7]（60%）等著名的最先进方法。

## 英文关键词

Adversarial patches ; Dimensionality reduction ; Singular Value Decomposition ; Model-agnostic defense ; Robustness

## 中文关键词

对抗补丁；降维；奇异值分解（SVD）；模型无关防御；鲁棒性

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
