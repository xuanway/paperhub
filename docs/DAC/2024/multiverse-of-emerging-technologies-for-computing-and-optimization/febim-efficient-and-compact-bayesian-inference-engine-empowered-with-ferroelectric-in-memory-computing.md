---
title: "FeBiM: Efficient and Compact Bayesian Inference Engine Empowered with Ferroelectric In-Memory Computing"
description: "DAC 2024 · Multiverse of Emerging Technologies for Computing and Optimization · FeBiM：由铁电存内计算赋能的高效紧凑贝叶斯推断引擎"
tags:
  - "DAC2024"
  - "Bayesian inference"
  - "ferroelectric in-memory computing"
  - "FeFET crossbar"
---

# FeBiM: Efficient and Compact Bayesian Inference Engine Empowered with Ferroelectric In-Memory Computing

**中文标题：** FeBiM：由铁电存内计算赋能的高效紧凑贝叶斯推断引擎

**所属 Session：** [Multiverse of Emerging Technologies for Computing and Optimization](index.md) · [DAC 2024](../index.md)

**作者：** Chao Li, Zhicheng Xu, Bo Wen, Ruibin Mao, Can Li, Thomas Kämpfe, Kai Ni, Xunzhao Yin

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a246；[DOI](https://doi.org/10.1145/3649329.3656538)

## 英文摘要

In scenarios with limited training data or where explainability is crucial, conventional neural network-based machine learning models often face challenges. In contrast, Bayesian inference-based algorithms excel in providing interpretable predictions and reliable uncertainty estimation in these scenarios. While many state-of-theart in-memory computing (IMC) architectures leverage emerging non-volatile memory (NVM) technologies to offer unparalleled computing capacity and energy efficiency for neural network workloads, their application in Bayesian inference is limited. This is because the core operations in Bayesian inference, i.e., cumulative multiplications of prior and likelihood probabilities, differ significantly from the multiplication-accumulation (MAC) operations common in neural networks, rendering them generally unsuitable for direct implementation in most existing IMC designs. In this paper, we propose FeBiM, an efficient and compact Bayesian inference engine powered by multi-bit ferroelectric field-effect transistor (FeFET)- based IMC. FeBiM effectively encodes the trained probabilities of a Bayesian inference model within a compact FeFET-based crossbar. It maps quantized logarithmic probabilities to discrete FeFET states. As a result, the accumulated outputs of the crossbar naturally represent the posterior probabilities, i.e., the Bayesian inference model's output given a set of observations. This approach enables efficient in-memory Bayesian inference without the need for additional calculation circuitry. As the first FeFET-based in-memory Bayesian inference engine, FeBiM achieves an impressive storage density of 26.32 Mb/mm2 and a computing efficiency of 581.40 TOPS/W in a representative Bayesian classification task. These results demonstrate 10.7×/43.4× improvement in compactness/efficiency compared to the state-of-the-art hardware implementation of Bayesian inference.

## 中文摘要

在训练数据有限或可解释性至关重要的场景中，传统的基于神经网络的机器学习模型常常面临挑战。相比之下，基于贝叶斯推断的算法在这些场景中擅长提供可解释的预测和可靠的不确定性估计。尽管许多最先进的存内计算（IMC）架构利用新兴非易失性存储器（NVM）技术，为神经网络工作负载提供了无与伦比的计算能力和能效，但它们在贝叶斯推断中的应用却很有限。这是因为贝叶斯推断中的核心操作，即先验概率与似然概率的累积乘法，与神经网络中常见的乘累加（MAC）操作有显著差异，使得它们通常不适合在大多数现有 IMC 设计中直接实现。本文提出 FeBiM，一种由基于多比特铁电场效应晶体管（FeFET）的 IMC 驱动的高效紧凑贝叶斯推断引擎。FeBiM 在紧凑的基于 FeFET 的交叉阵列中有效地编码贝叶斯推断模型的已训练概率。它将量化的对数概率映射到离散的 FeFET 状态。因此，交叉阵列的累积输出自然地表示后验概率，即在给定一组观测时贝叶斯推断模型的输出。该方法无需额外的计算电路即可实现高效的存内贝叶斯推断。作为首个基于 FeFET 的存内贝叶斯推断引擎，FeBiM 在代表性的贝叶斯分类任务中实现了 26.32 Mb/mm2 的令人瞩目的存储密度和 581.40 TOPS/W 的计算效率。这些结果表明，与最先进的贝叶斯推断硬件实现相比，其在紧凑性/效率上分别提升了 10.7×/43.4×。

## 英文关键词

Bayesian inference ; ferroelectric in-memory computing ; FeFET crossbar ; logarithmic probability encoding ; computing efficiency TOPS/W

## 中文关键词

贝叶斯推断；铁电存内计算；FeFET 交叉阵列；对数概率编码；TOPS/W 计算效率

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
