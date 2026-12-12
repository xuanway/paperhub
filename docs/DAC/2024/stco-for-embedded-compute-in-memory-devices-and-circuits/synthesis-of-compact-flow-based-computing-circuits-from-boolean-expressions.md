---
title: "Synthesis of Compact Flow-based Computing Circuits from Boolean Expressions"
description: "DAC 2024 · STCO for Embedded Compute in Memory Devices and Circuits · 由布尔表达式综合紧凑的流式计算电路"
tags:
  - "DAC2024"
  - "flow-based computing"
  - "in-memory computing"
  - "Boolean connectivity graph"
---

# Synthesis of Compact Flow-based Computing Circuits from Boolean Expressions

**中文标题：** 由布尔表达式综合紧凑的流式计算电路

**所属 Session：** [STCO for Embedded Compute in Memory Devices and Circuits](index.md) · [DAC 2024](../index.md)

**作者：** Sven Thijssen, Muhammad Rashedul Haq Rashed, Sumit Jha, Rickard Ewetz

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a30；[DOI](https://doi.org/10.1145/3649329.3657340)

## 英文摘要

Processing in-memory has the potential to accelerate high-data-rate applications beyond the limits of modern hardware. Flow-based computing is a computing paradigm for executing Boolean logic within nanoscale memory arrays by leveraging the natural flow of electric current. Previous approaches of mapping Boolean logic onto flow-based computing circuits have been constrained by their reliance on binary decision diagrams (BDDs), which translates into high area overhead. In this paper, we introduce a novel framework called FACTOR for mapping logic functions into dense flow-based computing circuits. The proposed methodology introduces Boolean connectivity graphs (BCGs) as a more versatile representation, capable of producing smaller crossbar circuits. The framework constructs concise BCGs using factorization and expression trees. Next, the BCGs are modified to be amenable for mapping to crossbar hardware. We also propose a time multiplexing strategy for sharing hardware between different Boolean functions. Compared with the state-of-the-art approach, the experimental evaluation using 14 circuits demonstrates that FACTOR reduces area, speed, and energy with 80%, 2%, and 12%, respectively, compared with the state-of-the-art synthesis method for flow-based computing.

## 中文摘要

存内处理有潜力超越现代硬件的极限来加速高数据速率应用。流式计算（flow-based computing）是一种计算范式，它利用电流的自然流动在纳米级存储阵列内执行布尔逻辑。以往将布尔逻辑映射到流式计算电路上的方法受制于对二元决策图（binary decision diagram，BDD）的依赖，这导致较高的面积开销。本文提出了一种名为 FACTOR 的新框架，用于将逻辑函数映射为稠密的流式计算电路。所提方法引入了布尔连通图（Boolean connectivity graph，BCG）作为一种更通用的表示形式，能够生成更小的交叉开关电路。该框架利用因式分解与表达式树构建简洁的 BCG。随后，对 BCG 进行修改，使其适合映射到交叉开关硬件。我们还提出了一种时间复用策略，用于在不同布尔函数之间共享硬件。与最先进方法相比，使用 14 个电路的实验评估表明，FACTOR 在面积、速度与能量上分别比流式计算的先进综合方法降低 80%、2% 与 12%。

## 英文关键词

flow-based computing ; in-memory computing ; Boolean connectivity graph ; factorization ; crossbar circuits

## 中文关键词

流式计算；存内计算；布尔连通图；因式分解；交叉开关电路

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
