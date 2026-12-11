---
title: "Tetris: A Compilation Framework for VQA Applications in Quantum Computing"
description: "ISCA 2024 · Session 3B · Tetris：面向量子计算中 VQA 应用的编译框架"
tags:
  - "ISCA2024"
  - "Quantum computing"
  - "VQA"
  - "compilation"
---

# Tetris: A Compilation Framework for VQA Applications in Quantum Computing

**中文标题：** Tetris：面向量子计算中 VQA 应用的编译框架

**所属 Session：** [Session 3B](index.md) · [ISCA 2024](../index.md)

**作者：** Yuwei Jin, Zirui Li, Fei Hua, Tianyi Hao, Huiyang Zhou, Yipeng Huang, Eddy Z. Zhang

**来源：** ISCA 2024，pp. 277–292；[DOI](https://doi.org/10.1109/ISCA59077.2024.00029)

## 英文摘要

Quantum computing has shown promise in solving complex problems by leveraging the principles of superposition and entanglement. Variational quantum algorithms (VQA) are a class of algorithms suited for near-term quantum computers due to their modest requirements of qubits and depths of computation. This paper introduces Tetris – a compilation framework for VQA applications on near-term quantum devices. Tetris focuses on reducing two-qubit gates in the compilation process since a two-qubit gate has an order of magnitude more significant error and execution time than a single-qubit gate. Tetris exploits unique opportunities in the circuit synthesis stage often overlooked by the state-of-the-art VQA compilers for reducing the number of two-qubit gates. Tetris comes with a refined IR of Pauli string to express such a two-qubit gate optimization opportunity. Moreover, Tetris is equipped with a fast bridging approach that mitigates the hardware mapping cost. Overall, Tetris demonstrates a reduction of up to 41.3% in CNOT gate counts, 37.9% in circuit depth, and 42.6% in circuit duration for various molecules of different sizes and structures compared with the state-of-the-art approaches. Tetris is open-sourced at this link.

## 中文摘要

量子计算已展现出通过利用叠加与纠缠原理来求解复杂问题的潜力。变分量子算法（VQA）是一类适合近期量子计算机的算法，因为它们对量子比特数量与计算深度的要求较为有限。本文提出 Tetris——一个面向近期量子设备上 VQA 应用的编译框架。Tetris 在编译过程中专注于减少双量子比特门，因为双量子比特门的错误率与执行时间比单量子比特门高出一个数量级。Tetris 发掘了线路综合（circuit synthesis）阶段中常被最先进的 VQA 编译器忽视的独特优化机会，用以减少双量子比特门的数量。Tetris 配备了更为精细的泡利串（Pauli string）中间表示（IR），以表达此类双量子比特门优化机会。此外，Tetris 还配有一种快速的桥接（bridging）方法，以缓解硬件映射开销。总体而言，与最先进的方法相比，对于尺寸与结构各异的多种分子，Tetris 在 CNOT 门数量上最多减少 41.3%，在线路深度上最多减少 37.9%，在线路持续时间上最多减少 42.6%。Tetris 已在本文给出的链接处开源。

## 英文关键词

Quantum computing; VQA; compilation

## 中文关键词

量子计算；变分量子算法（VQA）；编译

[返回 Session 3B](index.md) · [ISCA 2024 主页](../index.md)
