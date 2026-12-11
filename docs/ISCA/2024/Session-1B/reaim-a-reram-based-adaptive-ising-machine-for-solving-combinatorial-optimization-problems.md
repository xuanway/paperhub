---
title: "ReAIM: A ReRAM-based Adaptive Ising Machine for Solving Combinatorial Optimization Problems"
description: "ISCA 2024 · Session 1B · ReAIM：一种用于求解组合优化问题的基于 ReRAM 的自适应伊辛机"
tags:
  - "ISCA2024"
  - "Ising Machine"
  - "Combinatorial Optimization"
  - "ReRAM"
---

# ReAIM: A ReRAM-based Adaptive Ising Machine for Solving Combinatorial Optimization Problems

**中文标题：** ReAIM：一种用于求解组合优化问题的基于 ReRAM 的自适应伊辛机

**所属 Session：** [Session 1B](index.md) · [ISCA 2024](../index.md)

**作者：** Hao-Wei Chiang, Chin-Fu Nien, Hsiang-Yun Cheng, Kuei-Po Huang

**来源：** ISCA 2024，pp. 58–72；[DOI](https://doi.org/10.1109/ISCA59077.2024.00015)

## 英文摘要

Recently, in light of the success of quantum computers, research teams have actively developed quantum-inspired computers using classical computing technology. One notable success story is the Ising Machine (IM), which excels in efficiently solving NP-hard combinatorial optimization problems (COPs) in various domains such as finance, drug development, and logistics. However, IMs may encounter the von Neumann bottleneck due to significant data transfers between computing and memory units. To tackle this issue, processing-in-memory (PiM) leveraging resistive random-access memory (ReRAM) has emerged as a potential solution. Nonetheless, existing ReRAM-based IM accelerators face challenges stemming from non-ideal ReRAM devices and the limited flexibility in selecting solver algorithms. To overcome these limitations, we propose ReAIM, a ReRAM-based Adaptive Ising Machine, co-designed with an adaptive parameter search algorithm to dynamically select an appropriate solver algorithm and hardware/software parameters for the target COP. Based on our in-depth analysis, ReAIM accounts for the impact of both software parameters, such as the choice of local search algorithm and the number of spin flips, and hardware characteristics, including ReRAM-induced errors. Its reconfigurable architecture and optimized mapping/scheduling strategies enable efficient execution of the adaptive algorithm across various COPs, even for large-scale problems. Compared to the state-of-the-art SRAM-based IM accelerator, ReAIM achieves a 2.2× shorter time-to-solution (TTS), showcasing superior hardware performance without compromising solution quality.

## 中文摘要

近来，受量子计算机所取得成功的启发，研究团队利用经典计算技术积极研发量子启发式计算（quantum-inspired computing）。其中一个引人注目的成功案例是伊辛机（Ising Machine，IM）：它在高效求解金融、药物研发、物流等多个领域中的 NP 难组合优化问题（combinatorial optimization problem，COP）方面表现突出。然而，由于计算单元与存储单元之间存在大量数据传输，伊辛机可能遭遇冯·诺依曼瓶颈（von Neumann bottleneck）。为解决该问题，利用阻变存储器（resistive random-access memory，ReRAM）的存内计算（processing-in-memory，PiM）已成为一种潜在方案。尽管如此，现有的基于 ReRAM 的伊辛机加速器仍然面临挑战，其根源在于 ReRAM 器件的非理想特性，以及在求解算法选择上的灵活性受限。为克服这些局限，我们提出 ReAIM——一种基于 ReRAM 的自适应伊辛机（ReRAM-based Adaptive Ising Machine），它与一种自适应参数搜索算法协同设计，能够针对目标 COP 动态地选择合适的求解算法以及合适的硬件/软件参数。基于我们深入的分析，ReAIM 同时考虑了软件参数与硬件特性这两个方面的影响：软件参数如局部搜索算法（local search algorithm）的选择与自旋翻转（spin flip）次数，硬件特性则包括 ReRAM 引起的误差。其可重构架构（reconfigurable architecture）以及优化的映射/调度策略，使得该自适应算法能够在各类 COP 上高效执行，即便是大规模问题也不例外。与最先进的基于 SRAM 的伊辛机加速器相比，ReAIM 的求解时间（time-to-solution，TTS）缩短 2.2×，在不牺牲解质量的前提下展现出更优的硬件性能。

## 英文关键词

（原文未给出关键词）

## 中文关键词

伊辛机；组合优化问题；存内计算；阻变存储器；自适应参数搜索

[返回 Session 1B](index.md) · [ISCA 2024 主页](../index.md)
