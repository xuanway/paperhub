---
title: "BitPacker: Enabling High Arithmetic Efficiency in Fully Homomorphic Encryption Accelerators"
description: "ASPLOS 2024 · Session 11A · BitPacker：在全同态加密加速器中实现高算术效率"
tags:
  - "ASPLOS2024"
  - "fully homomorphic encryption"
  - "CKKS"
  - "hardware accelerators"
---

# BitPacker: Enabling High Arithmetic Efficiency in Fully Homomorphic Encryption Accelerators

**中文标题：** BitPacker：在全同态加密加速器中实现高算术效率

**所属 Session：** [Session 11A](index.md) · [ASPLOS 2024](../index.md)

**作者：** Nikola Samardzic, Daniel Sanchez

**来源：** ASPLOS 2024 第 2 卷，pp. 137–150；[DOI](https://doi.org/10.1145/3620665.3640397)

## 英文摘要

Fully Homomorphic Encryption (FHE) enables computing directly on encrypted data. Though FHE is slow on a CPU, recent hardware accelerators compensate most of FHE’s overheads, enabling real-time performance in complex programs like deep neural networks. However, the state-of-the-art FHE scheme, CKKS, is inefficient on accelerators. CKKS represents encrypted data using integers of widely different sizes (typically 30 to 60 bits). This leaves many bits unused in registers and arithmetic datapaths. This overhead is minor in CPUs, but accelerators are dominated by multiplications, so poor utilization causes large area and energy overheads. We present BitPacker, a new implementation of CKKS that keeps encrypted data packed in fixed-size words, enabling near-full arithmetic efficiency in accelerators. BitPacker is the first redesign of an FHE scheme that targets accelerators. On a state-of-the-art accelerator, BitPacker improves performance by gmean 59% and by up to 3×, and reduces energy by gmean 59%. BitPacker does not reduce precision and can be applied to all prior accelerators without hardware changes.

## 中文摘要

全同态加密（Fully Homomorphic Encryption，FHE）使得可以直接在加密数据上计算。尽管 FHE 在 CPU 上很慢，但近期的硬件加速器补偿了 FHE 的大部分开销，使深度神经网络等复杂程序能够实现实时性能。然而，最先进的 FHE 方案 CKKS 在加速器上效率低下。CKKS 用大小差异很大的整数（通常为 30 到 60 位）表示加密数据。这在寄存器和算术数据通路中留下了许多未使用的比特。在 CPU 上这一开销微不足道，但加速器以乘法为主导，因此利用率低下会造成巨大的面积与能耗开销。我们提出 BitPacker，一种 CKKS 的新实现，它把加密数据紧凑地打包在固定大小的字中，从而在加速器中实现接近满额的算术效率。BitPacker 是首个面向加速器对 FHE 方案进行的重新设计。在一种最先进的加速器上，BitPacker 平均提升性能 59%，最高达 3×，并平均降低能耗 59%。BitPacker 不降低精度，且无需硬件改动即可应用于所有先前的加速器。

## 英文关键词

fully homomorphic encryption ; CKKS ; hardware accelerators ; bit packing ; arithmetic efficiency

## 中文关键词

全同态加密；CKKS；硬件加速器；比特打包；算术效率

[返回 Session 11A](index.md) · [ASPLOS 2024 主页](../index.md)