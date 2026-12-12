---
title: "FCM: Wire Cutting For Fusion Reduction in Measurement-based Quantum Computing"
description: "DAC 2024 · Fix Quantum Errors to Win BQSKits · FCM：面向基于测量的量子计算的融合感知线路切割方法"
tags:
  - "DAC2024"
  - "Measurement-based Quantum Computing"
  - "Photonic"
  - "Fidelity"
---

# FCM: Wire Cutting For Fusion Reduction in Measurement-based Quantum Computing

**中文标题：** FCM：面向基于测量的量子计算的融合感知线路切割方法

**所属 Session：** [Fix Quantum Errors to Win BQSKits](index.md) · [DAC 2024](../index.md)

**作者：** Zewei Mo, Yingheng Li, Aditya Pawar, Xulong Tang, Jun Yang, Youtao Zhang

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a325；[DOI](https://doi.org/10.1145/3649329.3657346)

## 英文摘要

Measurement-based quantum computing (MBQC) is a promising quantum computing paradigm that carries out computation through one-way measurements on entangled photon qubits. Practical photonic hardware first generates a 2D mesh of resource states with each being a small number of entangled photon qubits and then exploits fusion operations to connect resource states to scale up the computation. Given that the fusion operation is highly error-prone, it is important to reduce the number of fusions for an MBQC circuit. In this paper, we propose FCM, a fusion-aware scheme that exploits wire cutting to improve the fidelity of MBQC. By cutting a large MBQC circuit into several smaller subcircuits, FCM effectively reduces the number of fusions in each subcircuit and thus improves the computation fidelity. Given circuit cutting requires classical post-processing to combine the results of subcircuits, FCM strives to achieve the best cutting strategy under different settings. Evaluation of representative benchmarks demonstrates that, when cutting a large circuit to two subcircuits, FCM reduces the maximum number of fusions of all subcircuits by 59.6% on average (up to 69.1%).

## 中文摘要

基于测量的量子计算（MBQC）是一种有前景的量子计算范式，它通过对纠缠光子量子比特的单向量子测量来完成计算。实际的光子硬件首先生成由资源态构成的二维网格，其中每个资源态由少量纠缠光子量子比特组成，然后利用融合操作将资源态连接起来以扩展计算规模。鉴于融合操作极易出错，减少 MBQC 电路中的融合次数十分重要。本文提出 FCM，一种融合感知方案，利用线路切割提升 MBQC 的保真度。通过将大型 MBQC 电路切割为若干较小的子电路，FCM 有效地减少了每个子电路中的融合次数，从而提升了计算保真度。鉴于电路切割需要经典后处理来组合子电路的结果，FCM 力求在不同设置下获得最佳的切割策略。对代表性基准的评估表明，当将大型电路切割为两个子电路时，FCM 将所有子电路的最大融合次数平均减少 59.6%（最高达 69.1%）。

## 英文关键词

Measurement-based Quantum Computing ; Photonic ; Fidelity ; wire cutting ; fusion operations

## 中文关键词

基于测量的量子计算；光子；保真度；线路切割；融合操作

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
