---
title: "Supporting Secure Multi-GPU Computing with Dynamic and Batched Metadata Management"
description: "HPCA 2024 · Security"
tags:
  - "HPCA2024"
  - "Security"
---

# Supporting Secure Multi-GPU Computing with Dynamic and Batched Metadata Management

**作者：** Seonjin Na（Georgia Institute of Technology）；Jungwoo Kim, Sunho Lee, Jaehyuk Huh（KAIST）

**会议：** HPCA 2024，pp. 204–217；[DOI](https://doi.org/10.1109/HPCA57654.2024.00025)

---

## 中文标题

以动态与批量元数据管理支持安全的多 GPU 计算

## 英文摘要

With growing problem sizes for GPU computing, multi-GPU systems with fine-grained memory sharing have emerged to improve the current coarse-grained unified memory support based on page migration. Such multi-GPU systems with shared memory pose a new challenge in securing CPU-GPU and inter-GPU communications, as the cost of secure data transfers adds a significant performance overhead. There are two overheads of secure communication in multi-GPU systems: First, extra overhead is added to generate one-time pads (OTPs) for authenticated encryption. Second, the security metadata such as MACs and counters passed along with encrypted data consume precious network bandwidth. This study investigates the performance impact of secure communication in multi-GPU systems and evaluates the prior CPU-oriented OTP precomputation schemes adapted for multi-GPU systems. Our investigation identifies the challenge with the limited OTP buffers for inter-GPU communication and the opportunity to reduce traffic for security metadata with bursty communications in GPUs. Based on the analysis, this paper proposes a new dynamic OTP buffer allocation technique, which adjusts the buffer assignment for each source-destination pair to reflect the communication patterns. To address the bandwidth problem by extra security metadata, the study employs a dynamic batching scheme to transfer only a single set of metadata for each batched group of data responses. The proposed design constantly tracks the communication pattern from each GPU, periodically adjusts the allocated buffer size, and dynamically forms batches of data transfers. Our evaluation shows that in a 16-GPU system, the proposed scheme can improve the performance by 13.2% and 17.5% on average from the prior cached and private schemes, respectively.

## 中文摘要

随着 GPU 计算问题规模不断增大，具备细粒度内存共享的多 GPU 系统应运而生，以改进当前基于页迁移的粗粒度统一内存支持。这类共享内存的多 GPU 系统为保障 CPU-GPU 之间与 GPU 之间的通信安全带来了新挑战，因为安全数据传输的代价会带来显著的性能开销。多 GPU 系统中安全通信存在两项开销：其一，为认证加密生成一次性填充（one-time pad，OTP）会带来额外开销；其二，随加密数据一同传输的 MAC、计数器等安全元数据会消耗宝贵的网络带宽。本研究考察多 GPU 系统中安全通信的性能影响，并评估此前面向 CPU 的 OTP 预计算方案移植到多 GPU 系统后的效果。我们的研究识别出 GPU 间通信中 OTP 缓冲受限这一挑战，以及利用 GPU 通信的突发特性降低安全元数据流量的机会。基于该分析，本文提出一种新的动态 OTP 缓冲分配技术，它针对每一对源—目的节点调整缓冲区分配以反映通信模式。为解决额外安全元数据带来的带宽问题，本研究采用动态批量方案，对每一批数据响应只传输单份元数据。所提设计持续跟踪每个 GPU 的通信模式，周期性调整分配的缓冲区大小，并动态形成数据传输批次。我们的评估表明，在 16 GPU 系统中，该方案相比此前的 cached 与 private 方案平均分别提升性能 13.2% 与 17.5%。

## 英文关键词

multi-GPU systems; secure communication; one-time pad; metadata management; batching

## 中文关键词

多 GPU 系统；安全通信；一次性填充；元数据管理；批处理

[返回 Session 2B](index.md) · [HPCA 2024 主页](../index.md)
