---
title: "QuFEM: Fast and Accurate Quantum Readout Calibration Using the Finite Element Method"
description: "ASPLOS 2024 · Session 5D · QuFEM：基于有限元法的快速精确量子读出校准"
tags:
  - "ASPLOS2024"
  - "quantum computing"
  - "readout calibration"
  - "quantum error mitigation"
---

# QuFEM: Fast and Accurate Quantum Readout Calibration Using the Finite Element Method

**中文标题：** QuFEM：基于有限元法的快速精确量子读出校准

**所属 Session：** [Session 5D](index.md) · [ASPLOS 2024](../index.md)

**作者：** Siwei Tan, Liqiang Lu, Hanyu Zhang, Jia Yu, Congliang Lang, Yongheng Shang, Xinkui Zhao, Mingshuai Chen, Yun Liang, Jianwei Yin

**来源：** ASPLOS 2024 第 2 卷，pp. 948–963；[DOI](https://doi.org/10.1145/3620665.3640380)

## 英文摘要

Quantum readout noise turns out to be the most significant source of error, which greatly affects the measurement fidelity. Matrix-based calibration has been demonstrated to be effective in various quantum platforms. However, existing methodologies are fundamentally limited in either scalability or accuracy. Inspired by the classical finite element method (FEM), a formal method to model the complex interaction between elements, we present our calibration framework named QuFEM. First, we apply a divide-and-conquer strategy that formulates the calibration as a series of tensor products with noise matrices. This matrices are iteratively characterized together with the calibrated probability distribution, aiming to capture the inherent locality of qubit interactions. Then, to accelerate the end-to-end calibration, we propose a sparse tensor-product engine to exploit the sparsity in the intermediate values. Our experiments show that QuFEM achieves 2.5×103× speedup in the 136-qubit calibration compared to the state-of-the-art matrix-based calibration technique [50], and provides 1.2× and 1.4× fidelity improvement on the 18-qubit and 36-qubit real-world quantum devices.

## 中文摘要

量子读出噪声被证明是最主要的误差来源，严重影响测量保真度。基于矩阵的校准已在多种量子平台上被证明有效。然而，现有方法从根本上受限于可扩展性或精度。受经典有限元法（FEM）——一种对单元之间复杂相互作用进行建模的形式化方法——的启发，我们提出了名为 QuFEM 的校准框架。首先，我们采用分治策略，将校准表述为一系列与噪声矩阵的张量积。这些矩阵与校准后的概率分布一起被迭代刻画，旨在捕捉量子比特相互作用固有的局部性。然后，为加速端到端校准，我们提出一种稀疏张量积引擎，以利用中间值的稀疏性。实验表明，与最先进的基于矩阵的校准技术 [50] 相比，QuFEM 在 136 量子比特校准上取得 2.5×10³× 的加速，并在 18 量子比特与 36 量子比特的真实量子设备上分别带来 1.2× 与 1.4× 的保真度提升。

## 英文关键词

quantum computing ; readout calibration ; quantum error mitigation

## 中文关键词

量子计算；读出校准；量子错误缓解

[返回 Session 5D](index.md) · [ASPLOS 2024 主页](../index.md)