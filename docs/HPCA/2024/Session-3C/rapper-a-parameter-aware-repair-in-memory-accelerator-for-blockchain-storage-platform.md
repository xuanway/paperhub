---
title: "Rapper: A Parameter-Aware Repair-in-Memory Accelerator for Blockchain Storage Platform"
description: "HPCA 2024 · Accelerator (non-DNN)"
tags:
  - "HPCA2024"
  - "Accelerator (non-DNN)"
---

# Rapper: A Parameter-Aware Repair-in-Memory Accelerator for Blockchain Storage Platform

**作者：** Chenlin Ma, Yingping Wang, Fuwen Chen, Jing Liao, Yi Wang, Rui Mao（Shenzhen University）

**会议：** HPCA 2024，pp. 468–482；[DOI](https://doi.org/10.1109/HPCA57654.2024.00042)

---

## 中文标题

Rapper：面向区块链存储平台的参数感知存内修复加速器

## 英文摘要

Blockchain storage platforms reward storage nodes for keeping user-uploaded data for a certain amount of time. These storage nodes are unstable and can go online or offline unpredictably at any time, leading to potential data loss. To prevent data loss, blockchain storage platforms adopt erasure codes on user-uploaded encrypted data. Data repair processes will be performed to recover the lost data. However, the data repair processes heavily rely on time-consuming erasure coding algorithms, mainly consisting of vector-matrix multiplications. The emerging processing-in-memory technique can efficiently speed up the processing of vector-matrix multiplications. It can be integrated into blockchain storage platforms to solve the data repair issue. This paper presents Rapper, a parameter-aware repair-in-memory accelerator for blockchain storage platforms. Rapper utilizes the computing power of emerging processing-in-memory architecture so that data repair processes can be processed in a parallel manner and the overall efficiency can be improved significantly. Specifically, at the hardware level, the ReRAM memory is reorganized into our proposed double bank, XRU, XGroup, and ReRAM crossbars structure. At the software level, a parallel decoding/encoding strategy is proposed to fully exploit the internal parallelism of ReRAM. We also propose an adaptive parameter-aware mapping to handle various sizes of stripes. To demonstrate the viability of the proposed technique, a representative blockchain storage project Storj is adopted as the default storage infrastructure. Experimental results show that Rapper can achieve a 1.96× speedup on average compared to the representative scheme.

## 中文摘要

区块链存储平台通过奖励存储节点在特定期限内保存用户上传的数据来运作。这些存储节点并不稳定，可能在任何时刻不可预测地上线或离线，从而导致潜在的数据丢失。为防数据丢失，区块链存储平台对用户上传的加密数据采用纠删码，并通过数据修复过程来恢复丢失的数据。然而，数据修复过程严重依赖耗时的纠删码算法，其主体是向量—矩阵乘法。新兴的存内处理技术能够高效加速向量—矩阵乘法的处理，可集成到区块链存储平台中以解决数据修复问题。本文提出 Rapper——一种面向区块链存储平台的参数感知存内修复加速器。Rapper 利用新兴存内处理架构的算力，使数据修复过程能够并行处理，从而显著提升整体效率。具体而言，在硬件层面，ReRAM 存储被重新组织为我们提出的双 bank、XRU、XGroup 与 ReRAM 交叉阵列结构；在软件层面，提出一种并行解码/编码策略，以充分利用 ReRAM 的内部并行性。我们还提出一种自适应参数感知映射，以处理各种尺寸的条带。为验证所提技术的可行性，采用具有代表性的区块链存储项目 Storj 作为默认存储基础设施。实验结果表明，Rapper 相比代表性方案平均取得 1.96× 加速。

## 英文关键词

Data Repair; Accelerator; Processing-in-memory; Blockchain Storage; Erasure Coding

## 中文关键词

数据修复；加速器；存内处理；区块链存储；纠删码

[返回 Session 3C](index.md) · [HPCA 2024 主页](../index.md)
