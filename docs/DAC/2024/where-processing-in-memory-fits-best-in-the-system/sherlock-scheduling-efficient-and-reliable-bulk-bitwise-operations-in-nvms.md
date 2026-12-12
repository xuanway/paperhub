---
title: "SHERLOCK: Scheduling Efficient and Reliable Bulk Bitwise Operations in NVMs"
description: "DAC 2024 · Where Processing-in-Memory Fits Best in the System · SHERLOCK：在 NVM 中调度高效且可靠的批量按位运算"
tags:
  - "DAC2024"
  - "Compute-in-memory"
  - "bulk-bitwise logic"
  - "scheduling"
---

# SHERLOCK: Scheduling Efficient and Reliable Bulk Bitwise Operations in NVMs

**中文标题：** SHERLOCK：在 NVM 中调度高效且可靠的批量按位运算

**所属 Session：** [Where Processing-in-Memory Fits Best in the System](index.md) · [DAC 2024](../index.md)

**作者：** Hamid Farzaneh, Joao Paulo De Lima, Ali Nezhadi Khelejani, Asif Ali Khan, Mahta Mayahinia, Mehdi Tahoori, Jeronimo Castrillon

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a293；[DOI](https://doi.org/10.1145/3649329.3658485)

## 英文摘要

Bulk bitwise operations are commonplace in application domains such as databases, web search, cryptography, and image processing. The ever-growing volume of data and processing demands of these domains often result in high energy consumption and latency in conventional system architectures, mainly due to data movement between the processing and memory subsystems. Non-volatile memories (NVMs), such as RRAM, PCM and STT-MRAM, facilitate conducting bulk-bitwise logic operations in-memory (CIM). Efficient mapping of complex applications to these CIM-capable NVMs is non-trivial and can even lead to slowdowns. This paper presents Sherlock, a novel mapping and scheduling method for efficient execution of bulk bitwise operations in NVMs. Sherlock collaboratively optimizes for performance and energy consumption and outperforms the state-of-the-art by 10× and 4.6×, respectively.

## 中文摘要

批量按位运算在数据库、网页搜索、密码学和图像处理等应用领域十分常见。这些领域不断增长的数据量与处理需求，常常导致传统系统架构中能耗高、延迟大，其主要原因在于处理子系统与存储子系统之间的数据搬运。非易失性存储器（NVM），如 RRAM、PCM 和 STT-MRAM，有助于在存内（compute-in-memory，CIM）执行批量按位逻辑运算。然而，将复杂应用高效地映射到这些具备 CIM 能力的 NVM 上并非易事，甚至可能导致性能下降。本文提出了 Sherlock，一种新颖的映射与调度方法，用于在 NVM 中高效执行批量按位运算。Sherlock 协同优化性能与能耗，分别以 10× 和 4.6× 的优势超越现有最先进方案。

## 英文关键词

Compute-in-memory ; bulk-bitwise logic ; scheduling ; reliability ; non-volatile memory (NVM)

## 中文关键词

存内计算；批量按位逻辑；调度；可靠性；非易失性存储器（NVM）

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
