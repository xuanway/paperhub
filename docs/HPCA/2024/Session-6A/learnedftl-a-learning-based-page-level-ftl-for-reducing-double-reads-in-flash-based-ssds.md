---
title: "LearnedFTL: A Learning-Based Page-Level FTL for Reducing Double Reads in Flash-Based SSDs"
description: "HPCA 2024 · SSD"
tags:
  - "HPCA2024"
  - "SSD"
---

# LearnedFTL: A Learning-Based Page-Level FTL for Reducing Double Reads in Flash-Based SSDs

**作者：** Shengzhe Wang, Zihang Lin, Suzhen Wu, Jie Zhang, Bo Mao（Xiamen University）；Hong Jiang（University of Texas at Arlington）

**会议：** HPCA 2024，pp. 616–629；[DOI](https://doi.org/10.1109/HPCA57654.2024.00054)

---

## 中文标题

LearnedFTL：降低闪存 SSD 双重读取的基于学习的页级 FTL

## 英文摘要

We present LearnedFTL, a new on-demand page-level flash translation layer (FTL) design, which employs learned indexes to improve the address translation efficiency of flash-based SSDs. The first of its kind, it reduces the number of double reads induced by address translation in random read accesses. LearnedFTL proposes three key techniques: an in-place-update linear model to build learned indexes efficiently, a virtual PPN representation to obtain contiguous PPNs for sorted LPNs, and a group-based allocation and model training via GC/rewrite strategy to reduce the training overhead. By tightly integrating the aforementioned key techniques, LearnedFTL considerably speeds up address translation while reducing the number of flash read accesses caused by the address translation. Our extensive experiments on a FEMU-based prototype show that LearnedFTL can reduce up to 55.5% address translation-induced double reads. As a result, LearnedFTL reduces the P99 tail latency by 2.9×~12.2× with an average of 5.5× and 8.2× compared to the state-of-the-art TPFTL and LeaFTL schemes, respectively.

## 中文摘要

我们提出 LearnedFTL——一种新的按需页级闪存转换层（FTL）设计，采用学习型索引来提升基于闪存的 SSD 的地址转换效率。作为该方向的首次尝试，它减少了随机读取中因地址转换引发的双重读取次数。LearnedFTL 提出三项关键技术：用于高效构建学习型索引的原位更新线性模型；一种虚拟 PPN 表示，为已排序的 LPN 获得连续的 PPN；以及通过 GC/重写策略实现的基于分组的分配与模型训练，以降低训练开销。通过紧密整合上述关键技术，LearnedFTL 在显著加速地址转换的同时，减少了因地址转换引起的闪存读取次数。我们在基于 FEMU 的原型上开展的广泛实验表明，LearnedFTL 可将地址转换引发的双重读取最多减少 55.5%。由此，相比最先进的 TPFTL 与 LeaFTL 方案，LearnedFTL 将 P99 尾时延分别降低 2.9×~12.2×，平均降低 5.5× 与 8.2×。

## 英文关键词

Learned Index; Flash Translation Layer; Solid-State Drive

## 中文关键词

学习型索引；闪存转换层；固态硬盘

[返回 Session 6A](index.md) · [HPCA 2024 主页](../index.md)
