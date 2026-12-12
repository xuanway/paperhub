---
title: "Mixed-Dimensional Qudit State Preparation Using Edge-Weighted Decision Diagrams"
description: "DAC 2024 · Fix Quantum Errors to Win BQSKits · 使用边加权决策图进行混合维度 qudit 态制备"
tags:
  - "DAC2024"
  - "qudit state preparation"
  - "mixed-dimensional systems"
  - "edge-weighted decision diagrams"
---

# Mixed-Dimensional Qudit State Preparation Using Edge-Weighted Decision Diagrams

**中文标题：** 使用边加权决策图进行混合维度 qudit 态制备

**所属 Session：** [Fix Quantum Errors to Win BQSKits](index.md) · [DAC 2024](../index.md)

**作者：** Kevin Mato, Stefan Hillmich, Robert Wille

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a50；[DOI](https://doi.org/10.1145/3649329.3656260)

## 英文摘要

Quantum computers have the potential to solve important problems which are fundamentally intractable on a classical computer. The underlying physics of quantum computing platforms supports using multi-valued logic, which promises a boost in performance over the prevailing two-level logic. One key element to exploiting this potential is the capability to efficiently prepare quantum states for multi-valued, or qudit, systems. Due to the time sensitivity of quantum computers, the circuits to prepare the required states have to be as short as possible. In this paper, we investigate quantum state preparation with a focus on mixed-dimensional systems, where the individual qudits may have different dimensionalities. The proposed approach automatically realizes quantum circuits constructing a corresponding mixed-dimensional quantum state. To this end, decision diagrams are used as a compact representation of the quantum state to be realized. We further incorporate the ability to approximate the quantum state to enable a finely controlled trade-off between accuracy, memory complexity, and number of operations in the circuit. Empirical evaluations demonstrate the effectiveness of the proposed approach in facilitating fast and scalable quantum state preparation, with performance directly linked to the size of the decision diagram. The implementation is freely available as part of Munich Quantum Toolkit (MQT) at github.com/cda-tum/mqt-qudits.

## 中文摘要

量子计算机有潜力解决经典计算机从根本上无法处理的重要问题。量子计算平台的底层物理支持使用多值逻辑，这有望比主流的二值逻辑带来性能提升。挖掘这一潜力的一个关键要素是能够高效地为多值（即 qudit）系统制备量子态。由于量子计算机的时间敏感性，用于制备所需状态的电路必须尽可能短。本文研究量子态制备，重点关注混合维度系统，即各个 qudit 可能具有不同的维度。所提出的方法能够自动生成构造相应混合维度量子态的量子电路。为此，使用决策图作为待实现量子态的紧凑表示。我们进一步加入了近似量子态的能力，以便在精度、内存复杂度和电路中操作数之间实现精细可控的折衷。实证评估表明，所提方法在促进快速、可扩展的量子态制备方面是有效的，其性能与决策图的规模直接相关。该实现作为 Munich Quantum Toolkit（MQT）的一部分，可在 github.com/cda-tum/mqt-qudits 免费获取。

## 英文关键词

qudit state preparation ; mixed-dimensional systems ; edge-weighted decision diagrams ; quantum circuit synthesis ; approximate state preparation

## 中文关键词

qudit 态制备；混合维度系统；边加权决策图；量子电路综合；近似态制备

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
