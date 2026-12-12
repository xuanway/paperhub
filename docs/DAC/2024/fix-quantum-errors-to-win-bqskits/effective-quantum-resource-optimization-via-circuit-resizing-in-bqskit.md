---
title: "Effective Quantum Resource Optimization via Circuit Resizing in BQSKit"
description: "DAC 2024 · Fix Quantum Errors to Win BQSKits · 通过 BQSKit 中的电路重定尺寸实现有效的量子资源优化"
tags:
  - "DAC2024"
  - "circuit resizing"
  - "qubit count reduction"
  - "gate dependency rules"
---

# Effective Quantum Resource Optimization via Circuit Resizing in BQSKit

**中文标题：** 通过 BQSKit 中的电路重定尺寸实现有效的量子资源优化

**所属 Session：** [Fix Quantum Errors to Win BQSKits](index.md) · [DAC 2024](../index.md)

**作者：** Siyuan Niu, Akel Hashim, Costin Iancu, Wibe Albert de Jong, Ed Younis

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a321；[DOI](https://doi.org/10.1145/3649329.3656534)

## 英文摘要

In the noisy intermediate-scale quantum era, mid-circuit measurement and reset operations facilitate novel circuit optimization strategies by reducing a circuit's qubit count in a method called resizing. This paper introduces two such algorithms. The first one leverages gate-dependency rules to reduce qubit count by 61.6% or 45.3% when optimizing depth as well. Based on numerical instantiation and synthesis, the second algorithm finds resizing opportunities in previously unresizable circuits via dependency rules and other state-of-the-art tools. This resizing algorithm, implemented in BQSKit, reduces qubit count by 20.7% on average for these previously impossible-to-resize circuits.

## 中文摘要

在含噪中等规模量子时代，线路中间测量与重置操作通过一种称为重定尺寸（resizing）的方法减少电路的量子比特数，从而促进了新颖的电路优化策略。本文引入两种此类算法。第一种算法利用门依赖规则，在同时优化深度时将量子比特数减少 61.6% 或 45.3%。基于数值实例化与综合，第二种算法通过依赖规则和其他先进工具，在先前无法重定尺寸的电路中寻找重定尺寸的机会。该重定尺寸算法在 BQSKit 中实现，对于这些此前无法重定尺寸的电路，平均将量子比特数减少 20.7%。

## 英文关键词

circuit resizing ; qubit count reduction ; gate dependency rules ; numerical instantiation ; BQSKit

## 中文关键词

电路重定尺寸；量子比特数削减；门依赖规则；数值实例化；BQSKit

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
