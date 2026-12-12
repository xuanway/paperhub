---
title: "Accelerating Multi-Scalar Multiplication for Efficient Zero Knowledge Proofs with Multi-GPU Systems"
description: "ASPLOS 2024 · Session 11A · 用多 GPU 系统加速多标量乘法以实现高效的零知识证明"
tags:
  - "ASPLOS2024"
  - "Zero knowledge proof"
  - "multi-scalar multiplication"
  - "multi-GPU systems"
---

# Accelerating Multi-Scalar Multiplication for Efficient Zero Knowledge Proofs with Multi-GPU Systems

**中文标题：** 用多 GPU 系统加速多标量乘法以实现高效的零知识证明

**所属 Session：** [Session 11A](index.md) · [ASPLOS 2024](../index.md)

**作者：** Zhuoran Ji, Zhiyuan Zhang, Jiming Xu, Lei Ju

**来源：** ASPLOS 2024 第 3 卷，pp. 57–70；[DOI](https://doi.org/10.1145/3620666.3651364)

## 英文摘要

Zero-knowledge proof is a cryptographic primitive that allows for the validation of statements without disclosing any sensitive information, foundational in applications like verifiable outsourcing and digital currency. However, the extensive proof generation time limits its widespread adoption. Even with GPU acceleration, proof generation can still take minutes, with Multi-Scalar Multiplication (MSM) accounting for about 78.2% of the workload. To address this, we present DistMSM, a novel MSM algorithm tailored for distributed multi-GPU systems. At the algorithmic level, DistMSM adapts Pippenger’s algorithm for multi-GPU setups, effectively identifying and addressing bottlenecks that emerge during scaling. At the GPU kernel level, DistMSM introduces an elliptic curve arithmetic kernel tailored for contemporary GPU architectures. It optimizes register pressure with two innovative techniques and leverages tensor cores for specific big integer multiplications. Compared to state-of-the-art MSM implementations, DistMSM offers an average 6.39× speedup across various elliptic curves and GPU counts. An MSM task that previously took seconds on a single GPU can now be completed in mere tens of milliseconds. It showcases the substantial potential and efficiency of distributed multi-GPU systems in ZKP acceleration.

## 中文摘要

零知识证明是一种密码学原语，允许在不泄露任何敏感信息的情况下验证陈述，是可验证外包与数字货币等应用的基础。然而，证明生成时间过长限制了其广泛采用。即便使用 GPU 加速，证明生成仍可能需要数分钟，其中多标量乘法（Multi-Scalar Multiplication，MSM）约占工作负载的 78.2%。为此，我们提出 DistMSM，一种为分布式多 GPU 系统量身定制的新型 MSM 算法。在算法层面，DistMSM 将 Pippenger 算法适配到多 GPU 环境，有效识别并解决扩展过程中出现的瓶颈。在 GPU 内核层面，DistMSM 引入针对当代 GPU 架构定制的椭圆曲线算术内核。它用两项创新技术优化寄存器压力，并利用 Tensor Core 完成特定的 big integer 乘法。与最先进的 MSM 实现相比，DistMSM 在各种椭圆曲线与不同 GPU 数量下平均带来 6.39× 的加速。原本在单个 GPU 上需要数秒的 MSM 任务，现在仅需数十毫秒即可完成。这展示了分布式多 GPU 系统在 ZKP 加速方面的巨大潜力与效率。

## 英文关键词

Zero knowledge proof ; multi-scalar multiplication ; multi-GPU systems ; Pippenger’s algorithm

## 中文关键词

零知识证明；多标量乘法；多 GPU 系统；Pippenger 算法

[返回 Session 11A](index.md) · [ASPLOS 2024 主页](../index.md)