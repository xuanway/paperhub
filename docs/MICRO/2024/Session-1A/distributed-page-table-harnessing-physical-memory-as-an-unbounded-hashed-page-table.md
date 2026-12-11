---
title: "Distributed Page Table: Harnessing Physical Memory as an Unbounded Hashed Page Table"
description: "MICRO 2024 · Session 1A · Distributed Page Table：将物理内存用作无界哈希页表"
tags:
  - "MICRO2024"
  - "Virtual Memory"
  - "Page Table"
  - "Hashed Page Table"
---

# Distributed Page Table: Harnessing Physical Memory as an Unbounded Hashed Page Table

**中文标题：** Distributed Page Table：将物理内存用作无界哈希页表

**所属 Session：** [Session 1A](index.md) · [MICRO 2024](../index.md)

**作者：** Osang Kwon, Yongho Lee, Junhyeok Park, Sungbin Jang, Byungchul Tak, Seokin Hong

**来源：** MICRO 2024，pp. 36–49；[DOI](https://doi.org/10.1109/MICRO61859.2024.00013)

## 英文摘要

Virtual memory systems rely on the page table, a crucial component that maps virtual addresses to physical addresses (i.e., address translation). While the Radix Page Table (RPT) has traditionally been used for this task, its limitations have become more apparent with the rise of memory-intensive applications. Recently, Hashed Page Tables (HPTs) have been explored as an alternative page table structure to offer faster address translation. However, the HPT introduces its own set of challenges, particularly in resizing the page table and allocating contiguous physical memory space for storing the table. To tackle the fundamental problem of the existing HPT designs, this paper introduces Distributed Page Table (DPT), a novel approach that utilizes the physical memory as a huge hashed page table. DPT distributes Page Table Entries (PTEs) across the entire physical memory space, significantly reducing the hash collisions while avoiding the table resizing overheads. When distributing the PTEs across the physical memory, they can be mapped to memory locations already allocated to data pages. This new type of collision, referred to as address collision, may reduce the effectiveness of the DPT. This paper showcases that the DPT can effectively resolve the address collision with three simple yet efficient techniques: Strided Open Addressing (SOA), Collision-Aware Virtual Address Allocation (CVA) and Collided Page Displacement (CPD). Our experimental results demonstrate that DPT achieves average performance improvements of 12.6%, 11.6%, and 8.7% compared to traditional RPT, the latest large-coverage TLB design, and state-of-the-art HPTs, respectively.

## 中文摘要

虚拟内存系统依赖页表这一关键组件完成虚拟地址到物理地址的映射（即地址转换）。传统上使用基数树页表（Radix Page Table，RPT）承担该任务，但随着访存密集型应用的兴起，其局限性愈发明显。近年来，哈希页表（Hashed Page Table，HPT）作为替代页表结构被研究，以提供更快的地址转换；然而 HPT 也带来自身的一系列挑战，尤其是在调整页表尺寸以及为存放页表而分配连续物理内存空间方面。为解决现有 HPT 设计的根本问题，本文提出 Distributed Page Table（DPT），一种将物理内存整体用作巨型哈希页表的新方法。DPT 将页表项（PTE）分散到整个物理内存空间中，在大幅减少哈希冲突的同时避免页表尺寸调整带来的开销。当把 PTE 分散到物理内存中时，它们可能被映射到已分配给数据页的内存位置；这种新型冲突被称为地址冲突，可能削弱 DPT 的有效性。本文表明，DPT 可通过三项简单而高效的技术有效化解地址冲突：跨步开放寻址（Strided Open Addressing，SOA）、冲突感知虚拟地址分配（Collision-Aware Virtual Address Allocation，CVA）以及冲突页置换（Collided Page Displacement，CPD）。实验结果表明，与传统的 RPT、最新的大覆盖范围 TLB 设计以及当前最先进的 HPT 相比，DPT 的平均性能分别提升 12.6%、11.6% 和 8.7%。

## 英文关键词

Virtual Memory; Page Table; Hashed Page Table

## 中文关键词

虚拟内存；页表；哈希页表

[返回 Session 1A](index.md) · [MICRO 2024 主页](../index.md)
