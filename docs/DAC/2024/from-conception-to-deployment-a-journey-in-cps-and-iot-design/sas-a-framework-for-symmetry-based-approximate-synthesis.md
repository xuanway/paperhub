---
title: "SAS – A Framework for Symmetry-based Approximate Synthesis"
description: "DAC 2024 · From Conception to Deployment, a Journey in CPS and IoT Design · SAS：一个基于对称性的近似综合框架"
tags:
  - "DAC2024"
  - "Approximate Computing"
  - "BDD"
  - "AIG"
---

# SAS – A Framework for Symmetry-based Approximate Synthesis

**中文标题：** SAS：一个基于对称性的近似综合框架

**所属 Session：** [From Conception to Deployment, a Journey in CPS and IoT Design](index.md) · [DAC 2024](../index.md)

**作者：** Niklas Jungnitz, Oliver Keszocze

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a278；[DOI](https://doi.org/10.1145/3649329.3658495)

## 英文摘要

Approximate Computing is a design paradigm that trades off computational accuracy for gains in non-functional aspects such as reduced area, increased computation speed, or power reduction. The latter is of special interest in the field of Internet of Things. In this paper we present SAS, a framework for symmetry-based approximate logic synthesis. Given a Boolean multi-output function, SAS approximates it by (partially) replacing its output functions by symmetric functions with minimal Hamming distance. The framework is capable of restricting the introduced error with respect to a parameterized error metric that covers many real-word use-cases. Experimental results on common benchmark sets as well as large bit width arithmetic Boolean functions confirm the effectiveness of the proposed framework. SAS is capable of synthesizing Boolean functions with size reductions of up to ≈ 45% while, at the same time, respecting the specified threshold on the error metric. The framework is publicly available as open-source software on GitHub.

## 中文摘要

近似计算是一种设计范式，它以计算精度换取非功能性方面的收益，例如减小面积、提高计算速度或降低功耗。后者在物联网领域尤受关注。本文提出 SAS，一个基于对称性的近似逻辑综合框架。给定一个布尔多输出函数，SAS 通过（部分地）将其输出函数替换为具有最小汉明距离的对称函数来对其进行近似。该框架能够依据一个参数化的误差度量来约束所引入的误差，该度量覆盖了许多实际应用场景。在常用基准集以及大位宽算术布尔函数上的实验结果证实了所提出框架的有效性。SAS 能够综合出规模缩减可达约 45% 的布尔函数，同时满足所指定的误差度量阈值。该框架已作为开源软件在 GitHub 上公开发布。

## 英文关键词

Approximate Computing ; BDD ; AIG ; Optimization ; Logic Synthesis

## 中文关键词

近似计算；二元决策图（BDD）；与门-反相器图（AIG）；优化；逻辑综合

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
