---
title: "Veiled Pathways: Investigating Covert and Side Channels within GPU Uncore"
description: "MICRO 2024 · Session 8A · Veiled Pathways：探究 GPU Uncore 中的隐蔽信道与侧信道"
tags:
  - "MICRO2024"
  - "Side Channel Leakage"
  - "GPU"
  - "MIG"
---

# Veiled Pathways: Investigating Covert and Side Channels within GPU Uncore

**中文标题：** Veiled Pathways：探究 GPU Uncore 中的隐蔽信道与侧信道

**所属 Session：** [Session 8A](index.md) · [MICRO 2024](../index.md)

**作者：** Yuanqing Miao, Yingtian Zhang, Dinghao Wu, Danfeng Zhang, Gang Tan, Rui Zhang, Mahmut Taylan Kandemir

**来源：** MICRO 2024，pp. 1169–1183；[DOI](https://doi.org/10.1109/MICRO61859.2024.00088)

## 英文摘要

With the emergence of GPUs as first-class compute engines, more concentrated focus has been put into covert and side channel discovery in these architectures. However, most of the covert and side channels uncovered on GPUs to date are rooted in "GPU cores", which include computational cores, cache and core interconnects, but they do not consider "GPU uncore", which include non-computational engines, GPU DRAM, host-GPU links and inter-GPU links. In this paper, we delve into the less-explored domains of GPU uncore, unveiling four novel leakage sources for covert and side channel exploitation: (1) GPU DRAM frequency scaling; (2) NVENC utilization; (3) NVDEC utilization; (4) NVJPEG utilization. What makes these covert and side channels interesting is that they all take effect under the GPU MPS mode – which fractionalizes GPU cores and GPU memory on both desktop-scale and server-scale GPUs. Furthermore, our study reevaluates PCI-e bandwidth allocation on GPUs. Notably, we have engineered covert and side channel capable of bypassing GPU MIG isolation – a mechanism implemented by NVIDIA to physically segregate hardware resources on server-scale GPUs. Our research showcases concrete examples of these covert and side channels, highlighting their potency in breaching system security, all achieved without necessitating root privileges. This underscores the practical implications and urgency of addressing these vulnerabilities in GPU architectures.

## 中文摘要

随着 GPU 成为一等计算引擎，针对这类架构的隐蔽信道与侧信道发现受到更多集中关注。然而，迄今为止在 GPU 上发现的隐蔽信道与侧信道大多植根于“GPU 核心”（GPU cores），即计算核心、缓存与核心间互连，却未考虑“GPU Uncore”，包括非计算引擎、GPU DRAM、主机—GPU 链路与 GPU 间链路。本文深入 GPU Uncore 这一较少被探索的领域，揭示了四种可用于隐蔽与侧信道利用的新泄漏源：（1）GPU DRAM 频率调节；（2）NVENC 利用率；（3）NVDEC 利用率；（4）NVJPEG 利用率。这些隐蔽与侧信道的特别之处在于，它们都在 GPU MPS 模式下生效——该模式在桌面级与服务器级 GPU 上都将 GPU 核心与 GPU 内存切分。此外，我们的研究重新评估了 GPU 上的 PCI-e 带宽分配。值得注意的是，我们构造出能够绕过 GPU MIG 隔离的隐蔽与侧信道——MIG 是 NVIDIA 在服务器级 GPU 上物理隔离硬件资源的机制。我们的研究展示了这些隐蔽与侧信道的具体实例，凸显其在突破系统安全方面的效力，且全部无需 root 权限即可实现。这强调了在 GPU 架构中应对这些脆弱性的现实意义与紧迫性。

## 英文关键词

Side channel leakage; GPU; MPS; MIG; video encoder; video decoder

## 中文关键词

侧信道泄漏；GPU；MPS；MIG；视频编码器；视频解码器

[返回 Session 8A](index.md) · [MICRO 2024 主页](../index.md)
