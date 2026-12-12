---
title: "ZENO: A Type-based Optimization Framework for Zero Knowledge Neural Network Inference"
description: "ASPLOS 2024 · Session 11A · ZENO：面向零知识神经网络推断的基于类型的优化框架"
tags:
  - "ASPLOS2024"
  - "ZKP"
  - "Neural Networks"
  - "Privacy"
---

# ZENO: A Type-based Optimization Framework for Zero Knowledge Neural Network Inference

**中文标题：** ZENO：面向零知识神经网络推断的基于类型的优化框架

**所属 Session：** [Session 11A](index.md) · [ASPLOS 2024](../index.md)

**作者：** Boyuan Feng, Zheng Wang, Yuke Wang, Shu Yang, Yufei Ding

**来源：** ASPLOS 2024 第 1 卷，pp. 450–464；[DOI](https://doi.org/10.1145/3617232.3624852)

## 英文摘要

Zero knowledge Neural Networks draw increasing attention for guaranteeing computation integrity and privacy of neural networks (NNs) based on zero-knowledge Succinct Non-interactive ARgument of Knowledge (zkSNARK) security scheme. However, the performance of zkSNARK NNs is far from optimal due to the million-scale circuit computation with heavy scalar-level dependency. In this paper, we propose a type-based optimizing framework for efficient zero-knowledge NN inference, namely ZENO (ZEro knowledge Neural network Optimizer). We first introduce ZENO language construct to maintain high-level semantics and the type information (e.g., privacy and tensor) for allowing more aggressive optimizations. We then propose privacy-type driven and tensor-type driven optimizations to further optimize the generated zkSNARK circuit. Finally, we design a set of NN-centric system optimizations to further accelerate zkSNARK NNs. Experimental results show that ZENO achieves up to 8.5× end-to-end speedup than state-of-the-art zkSNARK NNs. We reduce proof time for VGG16 from 6 minutes to 48 seconds, which makes zkSNARK NNs practical.

## 中文摘要

零知识神经网络因能基于零知识简洁非交互式知识论证（zkSNARK）安全方案保证神经网络（NN）的计算完整性与隐私而日益受到关注。然而，由于百万级规模的线路计算以及严重的标量级依赖，zkSNARK 神经网络的性能远未达到最优。本文提出一种基于类型的优化框架，用于高效的零知识神经网络推断，名为 ZENO（ZEro knowledge Neural network Optimizer）。我们首先引入 ZENO 语言构造，以保持高层语义与类型信息（例如隐私与张量），从而允许更激进的优化。随后，我们提出隐私类型驱动与张量类型驱动的优化，以进一步优化所生成的 zkSNARK 线路。最后，我们设计了一组以神经网络为中心的系统优化，以进一步加速 zkSNARK 神经网络。实验结果表明，ZENO 相较最先进的 zkSNARK 神经网络实现端到端加速最高达 8.5×。我们把 VGG16 的证明时间从 6 分钟缩短到 48 秒，使 zkSNARK 神经网络变得实用。

## 英文关键词

ZKP ; Neural Networks ; Privacy

## 中文关键词

ZKP；神经网络；隐私

[返回 Session 11A](index.md) · [ASPLOS 2024 主页](../index.md)