---
title: "LUTein: Dense-Sparse Bit-Slice Architecture With Radix-4 LUT-Based Slice-Tensor Processing Units"
description: "HPCA 2024 · Accelerator"
tags:
  - "HPCA2024"
  - "Accelerator"
---

# LUTein: Dense-Sparse Bit-Slice Architecture With Radix-4 LUT-Based Slice-Tensor Processing Units

**作者：** Dongseok Im, Hoi-Jun Yoo（KAIST）

**会议：** HPCA 2024，pp. 747–759；[DOI](https://doi.org/10.1109/HPCA57654.2024.00063)

---

## 中文标题

LUTein：具备 Radix-4 查找表切片张量处理单元的稠密—稀疏比特切片架构

## 英文摘要

Bit-slice architectures have been developed to support various bit-precision and data sparsity of deep neural networks (DNNs). However, because of low-bit precision and a wide range of sparsity of bit-slice computations, bit-slice architectures are challenging in multiplier-, processing element (PE)-, core-, and software (SW)-level designs. First, data sparsity causes a power trade-off between the Radix numbers of a multiplier, and the previous multipliers cannot take advantage of all sparsity ranges. Second, a bit-slice PE which integrated massive low-bit multiplier-and-accumulate (MAC) units brings about large data transactions compared to a fixed bit-width PE. Third, bit-slice core architectures only focus on either dense or sparse data computations, limiting the overall performance of bit-slice computations with a wide sparsity range. Lastly, low-bit bit-slice computations cause massive repetitive instruction fetches across hardware units. To solve the challenges, LUTein is proposed. It exploits the new lookup table (LUT)-based computing method to support the Radix-4 Modified Booth algorithm, achieving low power consumption in all sparsity ranges. Moreover, the slice-tensor PE efficiently processes slice-tensor data by sharing hardware units across the Radix-4 LUT-based MAC units. In addition, the LUTein architecture adopts a systolic datapath with a multi-port buffer to exploit both inter-PE data reuse and slice-level sparsity. Lastly, LUTein's instruction set architecture (ISA) and the hierarchical instruction decoder are introduced to alleviate repetitive instruction fetches. As a result, LUTein outperforms the state-of-the-art bit-slice architecture, Sibia, over 1.34× higher energy-efficiency and 1.78× higher area-efficiency.

## 中文摘要

比特切片架构被开发用于支持深度神经网络（DNN）的各种比特精度与数据稀疏度。然而，由于比特切片计算的低比特精度与宽稀疏范围，这类架构在乘法器、处理单元（PE）、核心与软件（SW）层面的设计上都颇具挑战。第一，数据稀疏性导致乘法器 Radix 数之间存在功耗权衡，而此前的乘法器无法利用所有稀疏范围。第二，集成大量低比特乘累加（MAC）单元的比特切片 PE 相比固定位宽 PE 会带来大量数据事务。第三，比特切片核心架构只关注稠密或稀疏数据计算中的一种，限制了宽稀疏范围内比特切片计算的整体性能。最后，低比特比特切片计算会在各硬件单元间造成大量重复的指令取指。为解决这些挑战，本文提出 LUTein。它采用新颖的基于查找表（LUT）的计算方法来支持 Radix-4 改进 Booth 算法，在所有稀疏范围内都能实现低功耗。此外，切片张量 PE 通过在 Radix-4 基于 LUT 的 MAC 单元之间共享硬件单元，高效处理切片张量数据。LUTein 架构还采用带多端口缓冲的脉动数据通路，以同时利用 PE 间数据复用与切片级稀疏性。最后，LUTein 引入了其指令集架构（ISA）与分层指令解码器，以缓解重复指令取指。由此，LUTein 优于最先进的比特切片架构 Sibia，能效高 1.34×、面积效率高 1.78×。

## 英文关键词

Bit-scalable architecture; deep neural network; Modified Booth algorithm; bit-slice; sparsity; LUT-based computing; slice-tensor; dense-sparse core architecture

## 中文关键词

比特可伸缩架构；深度神经网络；改进 Booth 算法；比特切片；稀疏性；基于查找表的计算；切片张量；稠密—稀疏核心架构

[返回 Session 6C](index.md) · [HPCA 2024 主页](../index.md)
