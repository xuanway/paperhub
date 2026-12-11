---
title: "DRAMScope: Uncovering DRAM Microarchitecture and Characteristics by Issuing Memory Commands"
description: "ISCA 2024 · Session 9B · DRAMScope：通过发出内存命令揭示 DRAM 微架构及其特性"
tags:
  - "ISCA2024"
  - "DRAM"
  - "Memory Characterization"
  - "Microarchitecture"
---

# DRAMScope: Uncovering DRAM Microarchitecture and Characteristics by Issuing Memory Commands

**中文标题：** DRAMScope：通过发出内存命令揭示 DRAM 微架构及其特性

**所属 Session：** [Session 9B](index.md) · [ISCA 2024](../index.md)

**作者：** Hwayong Nam, Seungmin Baek, Minbok Wi, Michael Jaemin Kim, Jaehyun Park, Chihun Song, Nam Sung Kim, Jung Ho Ahn

**来源：** ISCA 2024，pp. 1097–1111；[DOI](https://doi.org/10.1109/ISCA59077.2024.00083)

## 英文摘要

The demand for precise information on DRAM microarchitectures and error characteristics has surged, driven by the need to explore processing in memory, enhance reliability, and mitigate security vulnerability. Nonetheless, DRAM manufacturers have disclosed only a limited amount of information, making it difficult to find specific information on their DRAM microarchitectures. This paper addresses this gap by presenting more rigorous findings on the microarchitectures of commodity DRAM chips and their impacts on the characteristics of activate-induced bit-flips (AIBs), such as RowHammer and RowPress. The previous studies have also attempted to understand the DRAM microarchitectures and associated behaviors, but we have found some of their results to be misled by inaccurate address mapping and internal data swizzling, or lack of a deeper understanding of the modern DRAM cell structure. For accurate and efficient reverse-engineering, we use three tools: AIBs, retention time test, and RowCopy, which can be cross-validated. With these three tools, we first take a macroscopic view of modern DRAM chips to uncover the size, structure, and operation of their subarrays, memory array tiles (MATs), and rows. Then, we analyze AIB characteristics based on the microscopic view of the DRAM micro-architecture, such as 6F2 cell layout, through which we rectify misunderstandings regarding AIBs and discover a new data pattern that accelerates AIBs. Lastly, based on our findings at both macroscopic and microscopic levels, we identify previously unknown AIB vulnerabilities and propose a simple yet effective protection solution.

## 中文摘要

随着探索存内计算、提升可靠性以及缓解安全漏洞等需求的增长，人们对 DRAM 微架构与错误特性的精确信息的需求急剧上升。然而，DRAM 制造商仅披露了有限的信息，使得人们难以获得有关其 DRAM 微架构的具体信息。本文针对这一空白，给出了关于商用 DRAM 芯片微架构及其对激活诱发位翻转（activate-induced bitflips，AIB），如 RowHammer 和 RowPress，特性所产生影响的更为严谨的研究发现。以往的研究也曾试图理解 DRAM 微架构及相关行为，但我们发现其中一些结果被不准确的地址映射和内部数据混排（internal data swizzling）所误导，或者缺乏对现代 DRAM 存储单元（cell）结构的更深入理解。为实现准确且高效的逆向工程，我们使用了三种可相互交叉验证的工具：AIB、保持时间测试（retention time test）和 RowCopy。借助这三种工具，我们首先从宏观视角考察现代 DRAM 芯片，揭示其子阵列（subarray）、内存阵列块（memory array tile，MAT）以及行（row）的尺寸、结构与操作方式。然后，我们基于 DRAM 微架构的微观视角（例如 6F2 单元布局）分析 AIB 的特性，借此纠正了关于 AIB 的误解，并发现了一种可加速 AIB 的新数据模式。最后，基于我们在宏观与微观两个层面的发现，我们识别出此前未知的 AIB 漏洞，并提出了一种简单而有效的防护方案。

## 英文关键词

（原文未给出关键词）

## 中文关键词

DRAM 微架构；激活诱发位翻转（AIB）；RowHammer；RowPress；逆向工程

[返回 Session 9B](index.md) · [ISCA 2024 主页](../index.md)
