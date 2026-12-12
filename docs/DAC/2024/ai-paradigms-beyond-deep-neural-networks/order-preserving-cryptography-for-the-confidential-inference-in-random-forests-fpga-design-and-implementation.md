---
title: "Order-Preserving Encryption for the Confidential Inference in Random Forests: FPGA Design and Implementation"
description: "DAC 2024 · AI Paradigms beyond Deep Neural Networks · 面向随机森林中机密推理的保序加密：FPGA 设计与实现"
tags:
  - "DAC2024"
  - "Decision Tree"
  - "Random Forest"
  - "Order-preserving Encryption"
---

# Order-Preserving Encryption for the Confidential Inference in Random Forests: FPGA Design and Implementation

**中文标题：** 面向随机森林中机密推理的保序加密：FPGA 设计与实现

**所属 Session：** [AI Paradigms beyond Deep Neural Networks](index.md) · [DAC 2024](../index.md)

**作者：** Rupesh Raj Karn, Kashif Nawaz, Ibrahim (Abe) M. Elfadel

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a173；[DOI](https://doi.org/10.1145/3649329.3658481)

## 英文摘要

Prior work has addressed the problem of confidential inference in decision trees. Both traditional order-preserving cryptography (OPE) and order-preserving NTRU cryptography have been used to ensure data and model privacy in decision trees. Furthermore, FPGA architectures and implementations have been proposed for implementing such confidential inference algorithms on resourcelimited, edge-based platforms such as low-cost FPGA boards. In this paper, we address the challenging problem of scalability of order-preserving confidential inference to random forests, which are ensembles of decision trees that are meant to improve their classification accuracy and reduce their overfitting. The paper develops a methodology and an FPGA implementation strategy for scaling up OPE to random forests. In particular, a framework is used to study the multifaceted tradeoffs that exist between the number of trees in the random forest, the strength of the encryption, the accuracy of the inferences, and the resources of the edge platform. Extensive experiments are conducted using the MNIST dataset and the Intel DE10 Standard FPGA board.

## 中文摘要

已有工作研究了决策树中的机密推理问题。传统的保序密码（order-preserving cryptography，OPE）与保序 NTRU 密码均被用于确保决策树中的数据与模型隐私。此外，已有工作提出了 FPGA 架构与实现，用于在资源受限的边缘平台（如低成本 FPGA 开发板）上实现此类机密推理算法。本文解决将保序机密推理扩展到随机森林时所面临的可扩展性挑战——随机森林是由决策树构成的集成模型，旨在提升分类精度并减少过拟合。本文提出了一套方法学与 FPGA 实现策略，用于将 OPE 扩展至随机森林。具体而言，本文采用一个框架来研究随机森林中树的数量、加密强度、推理精度与边缘平台资源之间存在的多方面权衡。本文使用 MNIST 数据集与 Intel DE10 Standard FPGA 开发板进行了大量实验。

## 英文关键词

Decision Tree ; Random Forest ; Order-preserving Encryption ; Confidential Inference ; FPGA

## 中文关键词

决策树；随机森林；保序加密；机密推理；FPGA

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
