---
title: "HEAP: A Fully Homomorphic Encryption Accelerator with Parallelized Bootstrapping"
description: "ISCA 2024 · Session 6B · HEAP：一种支持并行化自举的全同态加密加速器"
tags:
  - "ISCA2024"
  - "CKKS"
  - "TFHE"
  - "scheme switching"
---

# HEAP: A Fully Homomorphic Encryption Accelerator with Parallelized Bootstrapping

**中文标题：** HEAP：一种支持并行化自举的全同态加密加速器

**所属 Session：** [Session 6B](index.md) · [ISCA 2024](../index.md)

**作者：** Rashmi Agrawal, Anantha Chandrakasan, Ajay Joshi

**来源：** ISCA 2024，pp. 756–769；[DOI](https://doi.org/10.1109/ISCA59077.2024.00060)

## 英文摘要

Fully homomorphic encryption (FHE) is a cryptographic technology with the potential to revolutionize data privacy by enabling computation on encrypted data. Lately, the CKKS FHE scheme has become quite popular because it can process real numbers. However, CKKS computing is not pervasive yet because it is resource-intensive both in terms of compute and memory, and is multiple orders of magnitude slower than computing on unencrypted data. The recent algorithmic and hardware optimizations to accelerate CKKS computing are promising, but CKKS computing continues to underperform due to an expensive operation known as bootstrapping. While there have been several efforts to accelerate bootstrapping, it continues to remain the main performance bottleneck. One of the reasons for this performance bottleneck is that unlike the non-bootstrapping parts of CKKS computing the bootstrapping algorithm is inherently sequential and exhibits interdependencies among the data. To address this challenge, in this paper, we introduce HEAP an accelerator that uses a hybrid scheme-switching approach. HEAP uses the CKKS scheme for the non-bootstrapping steps, but switches to the TFHE scheme when performing the bootstrapping step of the CKKS scheme. The hybrid approach transitions to the TFHE scheme by extracting coefficients from a single RLWE ciphertext to represent multiple LWE ciphertexts. We incorporate the bootstrapping function into the TFHE BlindRotate operation and simultaneously apply the BlindRotate operation to all LWE ciphertexts. A parallelized execution of bootstrapping is then feasible because there are no data dependencies between distinct LWE ciphertexts. With our approach, we require smaller-sized bootstrapping keys leading to about 18× less amount of data to be read from the main memory for the keys. In addition, we introduce a variety of hardware optimizations in HEAP— from modular arithmetic level to NTT and BlindRotate datapath optimizations. The approach in HEAP is agnostic of the hardware and can be mapped to any system with multiple compute nodes. To evaluate HEAP, we implemented it in RTL and mapped it to a single FPGA system and an eight-FPGA system. Our comprehensive evaluation of HEAP for the bootstrapping operation shows a 15.39× improvement when compared to FAB. Similarly, evaluation of HEAP for the logistic regression model training shows 14.71× and 11.57× improvement when compared to FAB and FAB-2 implementations, respectively.

## 中文摘要

全同态加密（fully homomorphic encryption, FHE）是一种密码学技术，它通过在加密数据上直接进行计算，有望彻底改变数据隐私保护的格局。近来，CKKS FHE 方案因其能够处理实数而变得相当流行。然而，CKKS 计算尚未普及，因为它在计算与内存两方面都是资源密集型的，并且比在未加密数据上计算慢若干个数量级。近期为加速 CKKS 计算而提出的算法与硬件优化颇具前景，但由于一项称为自举（bootstrapping）的高开销操作，CKKS 计算的性能仍然不佳。尽管已有若干加速自举的努力，它依然是主要的性能瓶颈。造成这一性能瓶颈的原因之一是：与 CKKS 计算中非自举的部分不同，自举算法本质上是串行的，并且数据之间存在相互依赖关系。为应对这一挑战，本文提出 HEAP，一种采用混合式方案切换（scheme-switching）方法的加速器。HEAP 在非自举步骤使用 CKKS 方案，而在执行 CKKS 方案的自举步骤时切换到 TFHE 方案。该混合方法通过从单个 RLWE 密文中提取系数来表示多个 LWE 密文，从而过渡到 TFHE 方案。我们将自举功能融入 TFHE 的 BlindRotate 操作，并对所有 LWE 密文同时施加 BlindRotate 操作。由于不同 LWE 密文之间不存在数据依赖，因此自举的并行化执行成为可能。采用我们的方法，所需的密钥规模更小，从而使需要从主存读取的密钥数据量减少约 18×。此外，我们在 HEAP 中引入了多种硬件优化——从模运算层面到 NTT 与 BlindRotate 数据通路优化。HEAP 的方法与具体硬件无关，可以映射到任何具有多个计算节点的系统。为评估 HEAP，我们将其以 RTL 实现，并映射到单 FPGA 系统与八 FPGA 系统。对自举操作的全面评估表明，HEAP 相较 FAB 取得 15.39× 的提升。同样地，对逻辑回归（logistic regression）模型训练的评估显示，HEAP 相较 FAB 与 FAB-2 实现分别取得 14.71× 与 11.57× 的提升。

## 英文关键词

CKKS; TFHE; scheme switching; bootstrapping; FPGA acceleration

## 中文关键词

CKKS；TFHE；方案切换；自举；FPGA 加速

[返回 Session 6B](index.md) · [ISCA 2024 主页](../index.md)
