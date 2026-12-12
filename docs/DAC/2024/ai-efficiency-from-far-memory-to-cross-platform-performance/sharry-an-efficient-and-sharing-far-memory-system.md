---
title: "Sharry: An Efficient and Sharing Far Memory System"
description: "DAC 2024 · AI Efficiency From Far Memory to Cross-Platform Performance · Sharry：一种高效且可共享的远端内存系统"
tags:
  - "DAC2024"
  - "far memory system"
  - "memory sharing"
  - "unified address space"
---

# Sharry: An Efficient and Sharing Far Memory System

**中文标题：** Sharry：一种高效且可共享的远端内存系统

**所属 Session：** [AI Efficiency From Far Memory to Cross-Platform Performance](index.md) · [DAC 2024](../index.md)

**作者：** Chen Chen, Yuhang Huang, Shuiguang Deng, Jianwei Yin, Xinkui Zhao

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a250；[DOI](https://doi.org/10.1145/3649329.3656508)

## 英文摘要

Far Memory System(FMS) allows applications to access memory on remote machines(called memory nodes). However, existing FMSs can't deal with large loads and have low efficiency in utilizing far memory, which leads to the inability to share memory nodes among multiple processes, limiting the scalability of FMS. In this paper, we propose Sharry, an efficient Sharing FMS. Sharry manages memory objects from multiple processes within a unified address space, avoiding the overhead of space switching. Sharry also optimizes the utilization of far memory with fine-grained memory management. Additionally, Sharry offloads memory allocation to dedicated CPU core in order to handle larger loads in the sharing scenario. Compared to state-of-the-art FMS, Sharry improves memory utilisation by 45%, causing only 9% performance degradation when multiple processes sharing single memory node.

## 中文摘要

远端内存系统（FMS）允许应用程序访问远程机器（称为内存节点）上的内存。然而，现有 FMS 无法应对大负载，且对远端内存的利用效率较低，这导致无法在多个进程之间共享内存节点，限制了 FMS 的可扩展性。本文提出 Sharry，一种高效的共享式 FMS。Sharry 在统一的地址空间内管理来自多个进程的内存对象，避免了空间切换的开销。Sharry 还通过细粒度的内存管理优化远端内存的利用率。此外，Sharry 将内存分配卸载到专用 CPU 核，以便在共享场景下应对更大的负载。与最先进的 FMS 相比，Sharry 将内存利用率提升 45%，且在多个进程共享单个内存节点时性能仅下降 9%。

## 英文关键词

far memory system ; memory sharing ; unified address space ; fine-grained memory management ; memory utilization

## 中文关键词

远端内存系统；内存共享；统一地址空间；细粒度内存管理；内存利用率

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
