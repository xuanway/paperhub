---
title: "Combining Parameterized Pulses and Contextual Subspace for More Practical VQE"
description: "DAC 2024 · Quantum Real Problem Solver · 结合参数化脉冲与上下文子空间以实现更实用的 VQE"
tags:
  - "DAC2024"
  - "parameterized quantum pulses"
  - "contextual subspace"
  - "variational quantum eigensolver"
---

# Combining Parameterized Pulses and Contextual Subspace for More Practical VQE

**中文标题：** 结合参数化脉冲与上下文子空间以实现更实用的 VQE

**所属 Session：** [Quantum Real Problem Solver](index.md) · [DAC 2024](../index.md)

**作者：** Zhiding Liang, Zhixin Song, Jinglei Cheng, Hang Ren, Tianyi Hao, Rui Yang, Yiyu Shi, Tongyang Li

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a122；[DOI](https://doi.org/10.1145/3649329.3656245)

## 英文摘要

In this paper, we explore the integration of parameterized quantum pulses with the contextual subspace method. The advent of parameterized quantum pulses marks a transition from traditional quantum gates to a more flexible and efficient approach to quantum computing. Working with pulses allows us to potentially access areas of the Hilbert space that are inaccessible with a CNOT-based circuit decomposition. Compared to solving the complete Hamiltonian via the traditional Variational Quantum Eigensolver (VQE), the computation of the contextual correction generally requires fewer qubits and measurements, thus improving computational efficiency. Plus a Pauli grouping strategy, our framework, SpacePulse, can minimize the quantum resource cost for the VQE and enhance the potential for processing larger molecular structures.

## 中文摘要

在本文中，我们探索了参数化量子脉冲与上下文子空间方法的集成。参数化量子脉冲的出现标志着从传统量子门向更灵活、更高效的量子计算方式的转变。使用脉冲使我们有可能访问基于 CNOT 的电路分解无法访问的希尔伯特空间区域。与通过传统变分量子本征求解器（Variational Quantum Eigensolver，VQE）求解完整哈密顿量相比，上下文修正的计算通常需要更少的量子比特与测量，从而提高计算效率。再加上泡利分组策略，我们的框架 SpacePulse 能够最小化 VQE 的量子资源开销，并增强处理更大分子结构的潜力。

## 英文关键词

parameterized quantum pulses ; contextual subspace ; variational quantum eigensolver ; Pauli grouping ; quantum resource cost

## 中文关键词

参数化量子脉冲；上下文子空间；变分量子本征求解器；泡利分组；量子资源开销

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
