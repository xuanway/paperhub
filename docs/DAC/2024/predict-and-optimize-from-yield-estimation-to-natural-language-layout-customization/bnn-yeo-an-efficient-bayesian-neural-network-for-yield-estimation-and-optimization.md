---
title: "BNN-YEO: an efficient Bayesian Neural Network for yield estimation and optimization"
description: "DAC 2024 · Predict and Optimize: From Yield Estimation to Natural Language Layout Customization · BNN-YEO：一种用于良率估计与优化的高效贝叶斯神经网络"
tags:
  - "DAC2024"
  - "Bayesian Neural Network"
  - "yield estimation"
  - "yield optimization"
---

# BNN-YEO: an efficient Bayesian Neural Network for yield estimation and optimization

**中文标题：** BNN-YEO：一种用于良率估计与优化的高效贝叶斯神经网络

**所属 Session：** [Predict and Optimize: From Yield Estimation to Natural Language Layout Customization](index.md) · [DAC 2024](../index.md)

**作者：** Zhenxing Dou, Ming Cheng, Ming Jia, Peng Wang

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a231；[DOI](https://doi.org/10.1145/3649329.3658242)

## 英文摘要

Yield estimation and optimization is ubiquitous in modern circuit design but remains elusive for large-scale chips. This is largely due to the mounting cost of transistor-level simulation and one's often limited resources. In this study, we propose a novel framework to estimate and optimize yield using Bayesian Neural Network (BNN-YEO). By coupling machine learning method with Bayesian network, our approach can effectively integrate prior knowledge and is unaffected by the overfitting problem prevalent in most surrogate models. With the introduction of a smooth approximation of the indicator function, it incorporates gradient information to facilitate global yield optimization. We examine its effectiveness via numerical experiments on 6T SRAM and found that BNN-YEO provides 100x speedup (in terms of SPICE simulations) over standard Monte Carlo in yield estimation, and 20x faster than the state-ofthe-art method for total yield estimation and optimization with improved accuracy.

## 中文摘要

良率估计与优化在现代电路设计中无处不在，但对大规模芯片而言仍难以实现。这在很大程度上源于晶体管级仿真成本的不断攀升以及人们往往有限的资源。在本研究中，我们提出一种新颖的框架，使用贝叶斯神经网络（BNN-YEO）来估计并优化良率。通过将机器学习方法与贝叶斯网络相结合，我们的方法能够有效整合先验知识，且不受多数代理模型中普遍存在的过拟合问题影响。通过引入指示函数的平滑近似，该方法融入梯度信息以促进全局良率优化。我们通过对 6T SRAM 的数值实验检验了其有效性，发现 BNN-YEO 在良率估计上相较标准蒙特卡洛方法（以 SPICE 仿真次数计）提供 100x 加速，并且在总良率估计与优化上比最先进的方法快 20x，同时精度更高。

## 英文关键词

Bayesian Neural Network ; yield estimation ; yield optimization ; 6T SRAM ; surrogate models

## 中文关键词

贝叶斯神经网络；良率估计；良率优化；6T SRAM；代理模型

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
