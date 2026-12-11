---
title: "On Error Correction for Nonvolatile Processing-In-Memory"
description: "ISCA 2024 · Session 6A · 面向非易失存内计算的纠错方法研究"
tags:
  - "ISCA2024"
  - "Processing-in-Memory"
  - "Error Correction"
  - "Nonvolatile Memory"
---

# On Error Correction for Nonvolatile Processing-In-Memory

**中文标题：** 面向非易失存内计算的纠错方法研究

**所属 Session：** [Session 6A](index.md) · [ISCA 2024](../index.md)

**作者：** Husrev Cilasun, Salonik Resch, Zamshed I. Chowdhury, Masoud Zabihi, Yang Lv, Brandon Zink, Jian-Ping Wang, Sachin S. Sapatnekar, Ulya R. Karpuzcu

**来源：** ISCA 2024，pp. 678–692；[DOI](https://doi.org/10.1109/ISCA59077.2024.00055)

## 英文摘要

Processing in memory (PiM) represents a promising computing paradigm to enhance performance of numerous data-intensive applications. Variants performing computing directly in emerging nonvolatile memories can deliver very high energy efficiency. PiM architectures directly inherit the vulnerabilities of the underlying memory substrates, but they also are subject to errors due to the computation in place. Numerous well-established error correcting codes (ECC) for memory exist, and are also considered in the PiM context, however, they typically ignore errors that occur throughout computation. In this paper we revisit the error correction design space for nonvolatile PiM, considering both storage/memory and computation-induced errors, surveying several self-checking and homomorphic approaches. We propose several solutions and analyze their complex performance-area-coverage trade-off, using three representative nonvolatile PiM technologies. All of these solutions guarantee single error correction for both, bulk bitwise computations and ordinary memory/storage errors.

## 中文摘要

存内计算（processing in memory, PiM）是一种颇具前景的计算范式，可用于提升众多数据密集型应用的性能。在新兴的非易失存储器（nonvolatile memory）中直接执行计算的这类变体可以提供极高的能效。PiM 架构直接继承了底层存储介质（memory substrate）的脆弱性（vulnerabilities），但同时还会因在原地（in place）进行计算而受到错误的困扰。针对存储器已存在众多成熟的错误校正码（error correcting codes, ECC），它们也在 PiM 场景中被加以考虑，然而这些方法通常忽略了在整个计算过程中发生的错误。本文重新审视非易失 PiM 的纠错设计空间（error correction design space），同时考虑存储/存储器错误与计算引发的错误（computation-induced errors），并综述了若干自检（self-checking）方法与同态（homomorphic）方法。我们提出了若干解决方案，并使用三种具有代表性的非易失 PiM 技术分析了它们在性能-面积-覆盖范围（performance-area-coverage）之间复杂的权衡关系。所有这些方案都能针对批量按位计算（bulk bitwise computations）以及普通的存储器/存储错误保证单错误校正（single error correction）。

## 英文关键词

（原文未给出关键词）

## 中文关键词

存内计算；非易失存储器；错误校正码；计算引发的错误；性能-面积-覆盖范围权衡

[返回 Session 6A](index.md) · [ISCA 2024 主页](../index.md)
