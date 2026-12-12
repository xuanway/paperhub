---
title: "An Encoding Scheme to Enlarge Practical DNA Storage Capacity by Reducing Primer-Payload Collisions"
description: "ASPLOS 2024 · Session 5B · 通过减少引物-载荷碰撞来扩大实用 DNA 存储容量的编码方案"
tags:
  - "ASPLOS2024"
  - "DNA storage"
  - "DNA encoding scheme"
  - "Primer-payload collision"
---

# An Encoding Scheme to Enlarge Practical DNA Storage Capacity by Reducing Primer-Payload Collisions

**中文标题：** 通过减少引物-载荷碰撞来扩大实用 DNA 存储容量的编码方案

**所属 Session：** [Session 5B](index.md) · [ASPLOS 2024](../index.md)

**作者：** Yixun Wei, Bingzhe Li, David H.C. Du

**来源：** ASPLOS 2024 第 2 卷，pp. 71–84；[DOI](https://doi.org/10.1145/3620665.3640417)

## 英文摘要

Deoxyribonucleic Acid (DNA), with its ultra-high storage density and long durability, is a promising long-term archival storage medium and is attracting much attention today. A DNA storage system encodes and stores digital data with synthetic DNA sequences and decodes DNA sequences back to digital data via sequencing. Many encoding schemes have been proposed to enlarge DNA storage capacity by increasing DNA encoding density. However, only increasing encoding density is insufficient because enhancing DNA storage capacity is a multifaceted problem. This paper assumes that random accesses are necessary for practical DNA archival storage. We identify all factors affecting DNA storage capacity under current technologies and systematically investigate the practical DNA storage capacity with several popular encoding schemes. The investigation result shows the collision between primers and DNA payload sequences is a major factor limiting DNA storage capacity. Based on this discovery, we designed a new encoding scheme called Collision Aware Code (CAC) to trade some encoding density for the reduction of primer-payload collisions. Compared with the best result among the five existing encoding schemes, CAC can extricate 120% more primers from collisions and increase the DNA tube capacity from 211.96 GB to 295.11 GB. Besides, we also evaluate CAC’s recoverability from DNA storage errors. The result shows CAC is comparable to those of existing encoding schemes.

## 中文摘要

脱氧核糖核酸（DNA）具有超高存储密度和长期耐久性，是一种有前景的长期归档存储介质，如今正受到广泛关注。DNA 存储系统用合成的 DNA 序列编码并存储数字数据，并通过测序将 DNA 序列解码回数字数据。已有许多编码方案通过提高 DNA 编码密度来扩大 DNA 存储容量。然而，仅提高编码密度是不够的，因为提升 DNA 存储容量是一个多层面的问题。本文假设随机访问对于实用的 DNA 归档存储是必要的。我们识别出当前技术下影响 DNA 存储容量的所有因素，并使用若干流行编码方案系统地考察实用的 DNA 存储容量。考察结果表明，引物（primer）与 DNA 载荷（payload）序列之间的碰撞是限制 DNA 存储容量的主要因素。基于这一发现，我们设计了一种名为碰撞感知编码（Collision Aware Code，CAC）的新编码方案，以牺牲部分编码密度来减少引物-载荷碰撞。与五种现有编码方案中最佳结果相比，CAC 可使多出 120% 的引物免于碰撞，并将 DNA 试管容量从 211.96 GB 提升至 295.11 GB。此外，我们还评估了 CAC 从 DNA 存储错误中恢复的能力。结果表明 CAC 与现有编码方案相当。

## 英文关键词

DNA storage ; DNA encoding scheme ; Primer-payload collision

## 中文关键词

DNA 存储；DNA 编码方案；引物-载荷碰撞

[返回 Session 5B](index.md) · [ASPLOS 2024 主页](../index.md)