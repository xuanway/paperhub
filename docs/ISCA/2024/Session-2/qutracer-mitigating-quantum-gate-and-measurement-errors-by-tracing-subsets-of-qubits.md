---
title: "QuTracer: Mitigating Quantum Gate and Measurement Errors by Tracing Subsets of Qubits"
description: "ISCA 2024 · Session 2 · QuTracer：通过追踪量子比特子集来缓解量子门错误与测量错误"
tags:
  - "ISCA2024"
  - "Quantum Error Mitigation"
  - "Quantum Circuit Cutting"
  - "Pauli Check Sandwiching"
---

# QuTracer: Mitigating Quantum Gate and Measurement Errors by Tracing Subsets of Qubits

**中文标题：** QuTracer：通过追踪量子比特子集来缓解量子门错误与测量错误

**所属 Session：** [Session 2](index.md) · [ISCA 2024](../index.md)

**作者：** Peiyi Li, Ji Liu, Alvin Gonzales, Zain Hamid Saleem, Huiyang Zhou, Paul Hovland

**来源：** ISCA 2024，pp. 103–117；[DOI](https://doi.org/10.1109/ISCA59077.2024.00018)

## 英文摘要

Quantum error mitigation plays a crucial role in the current noisy-intermediate-scale-quantum (NISQ) era. As we advance towards achieving a practical quantum advantage in the near term, error mitigation emerges as an indispensable component. One notable prior work, Jigsaw, demonstrates that measurement crosstalk errors can be effectively mitigated by measuring subsets of qubits. Jigsaw operates by running multiple copies of the original circuit, each time measuring only a subset of qubits. The localized distributions yielded from measurement subsetting suffer from less crosstalk and are then used to update the global distribution, thereby achieving improved output fidelity. Inspired by the idea of measurement subsetting, we propose QuTracer, a framework designed to mitigate both gate and measurement errors in subsets of qubits by tracing the states of qubit subsets throughout the computational process. In order to achieve this goal, we introduce a technique, qubit subsetting Pauli checks (QSPC), which utilizes circuit cutting and Pauli Check Sandwiching (PCS) to trace the qubit subsets distribution to mitigate errors. The QuTracer framework can be applied to various algorithms including, but not limited to, VQE, QAOA, quantum arithmetic circuits, QPE, and Hamiltonian simulations. In our experiments, we perform both noisy simulations and real device experiments to demonstrate that QuTracer is scalable and significantly outperforms the state-of-the-art approaches.

## 中文摘要

量子错误缓解在当前含噪声中等规模量子（NISQ）时代起着至关重要的作用。随着我们在近期内朝着实现实用的量子优势迈进，错误缓解已成为不可或缺的组成部分。先前一项值得注意的工作 Jigsaw 表明，通过测量量子比特的子集，可以有效缓解测量串扰错误。Jigsaw 的工作方式是运行原始电路的多个副本，每次只测量一个量子比特子集。由测量子集化得到的局部化分布受到的串扰更少，随后被用于更新全局分布，从而获得更高的输出保真度。受测量子集化这一思想的启发，我们提出 QuTracer，这是一个通过在计算过程中追踪量子比特子集的状态，来缓解量子比特子集中的门错误和测量错误的框架。为实现这一目标，我们引入了一种称为量子比特子集化 Pauli 校验（qubit subsetting Pauli checks，QSPC）的技术，它利用电路切割和 Pauli 校验夹层（Pauli Check Sandwiching，PCS）来追踪量子比特子集的分布以缓解错误。QuTracer 框架可应用于多种算法，包括但不限于 VQE、QAOA、量子算术电路、QPE 以及哈密顿量模拟。在实验中，我们同时进行了含噪仿真和真实设备实验，以证明 QuTracer 具有可扩展性，并且显著优于当前最先进的方法。

## 英文关键词

Quantum Error Mitigation; Quantum Circuit Cutting; Pauli Check Sandwiching

## 中文关键词

量子错误缓解；量子电路切割；Pauli 校验夹层

[返回 Session 2](index.md) · [ISCA 2024 主页](../index.md)
