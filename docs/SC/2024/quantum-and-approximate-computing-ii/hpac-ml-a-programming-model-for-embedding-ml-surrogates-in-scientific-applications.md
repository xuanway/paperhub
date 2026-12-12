---
title: "HPAC-ML: A Programming Model for Embedding ML Surrogates in Scientific Applications"
description: "SC 2024 · Quantum and Approximate Computing II · HPAC-ML：一种在科学应用中嵌入 ML 代理模型的编程模型"
tags:
  - "SC2024"
  - "Post-Moore Computing"
  - "Quantum Computing"
---

# HPAC-ML: A Programming Model for Embedding ML Surrogates in Scientific Applications

**中文标题：** HPAC-ML：一种在科学应用中嵌入 ML 代理模型的编程模型

**所属 Session：** [Quantum and Approximate Computing II](index.md) · [SC 2024](../index.md)

**作者：** Zane Fink, Konstantinos Parasyris, Praneet Rathi, Giorgis Georgakoudis, Harshitha Menon, Peer-Timo Bremer

**来源：** SC 2024，pp. 1128–1143；[DOI](https://doi.org/10.1109/SC41406.2024.00078)

## 英文摘要

Recent advancements in Machine Learning (ML) have substantially improved its predictive and computational abilities, offering promising opportunities for surrogate modeling in scientific applications. By accurately approximating complex functions with low computational cost, ML-based surrogates can accelerate scientific applications by replacing computationally intensive components with faster model inference. However, integrating ML models into these applications remains a significant challenge, hindering the widespread adoption of ML surrogates as an approximation technique in modern scientific computing. We propose an easy-to-use directive-based programming model that enables developers to seamlessly describe the use of ML models in scientific applications. The runtime support, as instructed by the programming model, performs data assimilation using the original algorithm and can replace the algorithm with model inference. Our evaluation across five benchmarks, testing over 5000 ML models, shows up to 83.6× speed improvements with minimal accuracy loss (as low as 0.01 RMSE).

## 中文摘要

机器学习（ML）的近期进展大幅提升了其预测与计算能力，为科学应用中的代理建模提供了广阔机遇。ML 代理模型能够以较低的计算代价精确近似复杂函数，通过用更快的模型推理替代计算密集的组件，从而加速科学应用。然而，将 ML 模型集成到这些应用中仍是一项重大挑战，阻碍了 ML 代理模型作为近似技术在现代科学计算中的广泛采用。我们提出了一种易于使用、基于指示符（directive）的编程模型，使开发者能够以无缝的方式描述科学应用中 ML 模型的使用。运行时支持按照编程模型的指示，使用原始算法进行数据同化，并可用模型推理替代该算法。我们在五个基准测试、超过 5000 个 ML 模型上的评测显示，最高可获得 83.6× 的加速，而精度损失极小（低至 0.01 RMSE）。

## 英文关键词

High Performance Computing, Parallel Programming Model, Scientific Machine Learning, Approximate Computing, Neural Networks

## 中文关键词

高性能计算；并行编程模型；科学机器学习；近似计算；神经网络

[返回 Quantum and Approximate Computing II](index.md) · [SC 2024 主页](../index.md)
