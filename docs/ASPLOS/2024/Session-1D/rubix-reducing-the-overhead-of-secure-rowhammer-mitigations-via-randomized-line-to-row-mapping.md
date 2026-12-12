---
title: "Rubix: Reducing the Overhead of Secure Rowhammer Mitigations via Randomized Line-to-Row Mapping"
description: "ASPLOS 2024 · Session 1D · Rubix：通过随机化 line-to-row 映射降低安全 Rowhammer 缓解机制的开销"
tags:
  - "ASPLOS2024"
  - "DRAM"
  - "Rowhammer"
  - "Memory Mapping"
---

# Rubix: Reducing the Overhead of Secure Rowhammer Mitigations via Randomized Line-to-Row Mapping

**中文标题：** Rubix：通过随机化 line-to-row 映射降低安全 Rowhammer 缓解机制的开销

**所属 Session：** [Session 1D](index.md) · [ASPLOS 2024](../index.md)

**作者：** Anish Saxena, Saurav Mathur, Moinuddin Qureshi

**来源：** ASPLOS 2024 第 2 卷，pp. 1014–1028；[DOI](https://doi.org/10.1145/3620665.3640404)

## 英文摘要

Modern systems mitigate Rowhammer using victim refresh, which refreshes neighbours of an aggressor row when it encounters a specified number of activations. Unfortunately, complex attack patterns like Half-Double break victim-refresh, rendering current systems vulnerable. Instead, recently proposed secure Rowhammer mitigations perform mitigative action on the aggressor rather than the victims. Such schemes employ mitigative actions such as row-migration or access-control and include AQUA, SRS, and Blockhammer. While these schemes incur only modest slowdowns at Rowhammer thresholds of few thousand, they incur prohibitive slowdowns (15%-600%) for lower thresholds that are likely in the near future. The goal of our paper is to make secure Rowhammer mitigations practical at such low thresholds. Our paper provides the key insights that benign application encounter thousands of hot rows (receiving more activations than the threshold) due to the memory mapping, which places spatially proximate lines in the same row to maximize row-buffer hitrate. Unfortunately, this causes row to receive activations for many frequently used lines. We propose Rubix, which breaks the spatial correlation in the line-to-row mapping by using an encrypted address to access the memory, reducing the likelihood of hot rows by 2 to 3 orders of magnitude. To aid row-buffer hits, Rubix randomizes a group of 1-4 lines. We also propose Rubix-D, which dynamically changes the line-to-row mapping. Rubix-D minimizes hot-rows and makes it much harder for an adversary to learn the spatial neighbourhood of a row. Rubix reduces the slowdown of AQUA (from 15% to 1%), SRS (from 60% to 2%), and Blockhammer (from 600% to 3%) while incurring a storage of less than 1 Kilobyte.

## 中文摘要

现代系统使用受害者刷新来缓解 Rowhammer：当一个攻击者行（aggressor row）遇到指定次数的激活时，就刷新其邻居行。不幸的是，像 Half-Double 这样复杂的攻击模式会攻破受害者刷新，使当前系统变得脆弱。相反，近期提出的安全 Rowhammer 缓解机制对攻击者而非受害者执行缓解动作。此类方案采用行迁移或访问控制等缓解动作，包括 AQUA、SRS 和 Blockhammer。虽然这些方案在数千的 Rowhammer 阈值下只带来适度减速，但对于在不久的将来很可能出现的更低阈值，它们会带来难以承受的减速（15%-600%）。本文的目标是使安全 Rowhammer 缓解在此类低阈值下变得实用。本文提供了关键洞见：由于内存映射将空间上邻近的 cache line 放入同一 DRAM 行以最大化行缓冲区命中率，良性应用会遭遇数千个热行（接收的激活次数超过阈值）。不幸的是，这会使某些行因许多频繁使用的 line 而接收到激活。我们提出 Rubix，它通过使用加密地址访问内存来打破 line-to-row 映射中的空间相关性，将热行的可能性降低 2 到 3 个数量级。为帮助行缓冲区命中，Rubix 对一组 1-4 个 line 进行随机化。我们还提出 Rubix-D，它动态改变 line-to-row 映射。Rubix-D 最小化热行，并使攻击者更难学习某一行的空间邻域。Rubix 降低了 AQUA 的减速（从 15% 降至 1%）、SRS 的减速（从 60% 降至 2%）和 Blockhammer 的减速（从 600% 降至 3%），同时占用不到 1 KB 的存储。

## 英文关键词

DRAM ; Rowhammer ; Memory Mapping

## 中文关键词

DRAM；RowHammer；内存映射

[返回 Session 1D](index.md) · [ASPLOS 2024 主页](../index.md)