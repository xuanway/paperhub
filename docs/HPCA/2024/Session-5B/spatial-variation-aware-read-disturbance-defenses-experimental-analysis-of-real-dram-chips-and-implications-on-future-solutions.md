---
title: "Spatial Variation-Aware Read Disturbance Defenses: Experimental Analysis of Real DRAM Chips and Implications on Future Solutions"
description: "HPCA 2024 · Rowhammer"
tags:
  - "HPCA2024"
  - "Rowhammer"
---

# Spatial Variation-Aware Read Disturbance Defenses: Experimental Analysis of Real DRAM Chips and Implications on Future Solutions

**作者：** Abdullah Giray Yağlıkçı, Yahya Can Tuğrul, Geraldo F. Oliveira, İsmail Emir Yüksel, Ataberk Olgun, Haocong Luo, Onur Mutlu（ETH Zürich）

**会议：** HPCA 2024，pp. 560–577；[DOI](https://doi.org/10.1109/HPCA57654.2024.00048)

---

## 中文标题

空间差异感知的读扰动防御：真实 DRAM 芯片的实验分析与对未来方案的启示

## 英文摘要

Read disturbance in modern DRAM chips is a widespread phenomenon and is reliably used for breaking memory isolation, a fundamental building block for building robust systems. RowHammer and RowPress are two examples of read disturbance in DRAM where repeatedly accessing (hammering) or keeping active (pressing) a memory location induces bitflips in other memory locations. Unfortunately, shrinking technology node size exacerbates read disturbance in DRAM chips over generations. As a result, existing defense mechanisms suffer from significant performance and energy overheads, limited effectiveness, or prohibitively high hardware complexity.

In this paper, we tackle these shortcomings by leveraging the spatial variation in read disturbance across different memory locations in real DRAM chips. To do so, we 1) present the first rigorous real DRAM chip characterization study of spatial variation of read disturbance and 2) propose Svärd, a new mechanism that dynamically adapts the aggressiveness of existing solutions based on the row-level read disturbance profile. Our experimental characterization on 144 real DDR4 DRAM chips representing 11 die revisions demonstrates a large variation in read disturbance vulnerability across different memory locations: in the part of memory with the worst read disturbance vulnerability, 1) up to 2× the number of bitflips can occur and 2) bitflips can occur at an order of magnitude fewer accesses, compared to the memory locations with the least vulnerability to read disturbance. Svärd leverages this variation to reduce the overheads of five state-of-the-art read disturbance solutions, and thus significantly increases system performance.

## 中文摘要

现代 DRAM 芯片中的读扰动是一种普遍现象，常被可靠地用于破坏内存隔离——而内存隔离是构建健壮系统的基础构件。RowHammer 与 RowPress 是 DRAM 中读扰动的两个例子：反复访问（hammer/敲击）或长时间保持激活（press/按压）某内存位置，会在其他内存位置诱发位翻转。遗憾的是，随着工艺节点逐代缩小，DRAM 芯片中的读扰动不断加剧。因此，现有防御机制或带来显著的性能与能耗开销，或有效性有限，或硬件复杂度高得难以承受。

本文通过利用真实 DRAM 芯片中不同内存位置之间读扰动的空间差异来应对这些不足。为此，我们 1）首次对读扰动的空间差异开展严谨的真实 DRAM 芯片刻画研究；2）提出 Svärd——一种依据行级读扰动画像，动态调整现有方案激进程度的机制。我们对代表 11 种裸片修订版的 144 片真实 DDR4 DRAM 芯片开展实验刻画，结果表明不同内存位置之间的读扰动脆弱性存在巨大差异：在脆弱性最差的那部分内存中，相比脆弱性最低的内存位置，1）位翻转数量最高可达 2×，2）位翻转可在少一个数量级的访问次数下发生。Svärd 利用这一差异降低五种最先进读扰动方案的开销，从而显著提升系统性能。

## 英文关键词

DRAM; Memory; Security; Reliability; Read Disturbance; RowHammer; RowPress; Real Chip; Characterization; Spatial Variation

## 中文关键词

DRAM；内存；安全；可靠性；读扰动；RowHammer；RowPress；真实芯片；刻画；空间差异

[返回 Session 5B](index.md) · [HPCA 2024 主页](../index.md)
