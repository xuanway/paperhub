---
title: "Functionally-Complete Boolean Logic in Real DRAM Chips: Experimental Characterization and Analysis"
description: "HPCA 2024 · Near Memory Processing"
tags:
  - "HPCA2024"
  - "Near Memory Processing"
---

# Functionally-Complete Boolean Logic in Real DRAM Chips: Experimental Characterization and Analysis

**作者：** Ismail Emir Yüksel, Yahya Can Tuğrul, Ataberk Olgun, F. Nisa Bostancı, A. Giray Yağlıkçı, Geraldo F. Oliveira, Haocong Luo, Juan Gómez-Luna, Mohammad Sadrosadati, Onur Mutlu（ETH Zürich）

**会议：** HPCA 2024，pp. 280–296；[DOI](https://doi.org/10.1109/HPCA57654.2024.00030)

---

## 中文标题

真实 DRAM 芯片中的功能完备布尔逻辑：实验刻画与分析

## 英文摘要

Processing-using-DRAM (PuD) is an emerging paradigm that leverages the analog operational properties of DRAM circuitry to enable massively parallel in-DRAM computation. PuD has the potential to significantly reduce or eliminate costly data movement between processing elements and main memory. A common approach for PuD architectures is to make use of bulk bitwise computation (e.g., AND, OR, NOT). Prior works experimentally demonstrate three-input MAJ (i.e., MAJ3) and two-input AND and OR operations in commercial off-the-shelf (COTS) DRAM chips. Yet, demonstrations on COTS DRAM chips do not provide a functionally complete set of operations (e.g., NAND or AND and NOT).

We experimentally demonstrate that COTS DRAM chips are capable of performing 1) functionally-complete Boolean operations: NOT, NAND, and NOR and 2) many-input (i.e., more than two-input) AND and OR operations. We present an extensive characterization of new bulk bitwise operations in 256 off-the-shelf modern DDR4 DRAM chips. We evaluate the reliability of these operations using a metric called success rate: the fraction of correctly performed bitwise operations. Among our 19 new observations, we highlight four major results. First, we can perform the NOT operation on COTS DRAM chips with a 98.37% success rate on average. Second, we can perform up to 16-input NAND, NOR, AND, and OR operations on COTS DRAM chips with high reliability (e.g., 16-input NAND, NOR, AND, and OR with an average success rate of 94.94%, 95.87%, 94.94%, and 95.85%, respectively). Third, data pattern only slightly affects NAND, NOR, AND, and OR operations. Our results show that executing NAND, NOR, AND, and OR operations with random data patterns decrease the success rate compared to all logic-1/logic-0 patterns by 1.39%, 1.97%, 1.43%, and 1.98%, respectively. Fourth, NOT, NAND, NOR, AND, and OR operations are highly resilient to temperature changes, with small success rate fluctuations of at most 1.66% among all the tested operations when the temperature is increased from 50°C to 95°C. We believe these empirical results demonstrate the promising potential of using DRAM as a computation substrate.

## 中文摘要

利用 DRAM 处理（Processing-using-DRAM，PuD）是一种新兴范式，它利用 DRAM 电路的模拟工作特性，在 DRAM 内部实现大规模并行计算。PuD 有望显著减少甚至消除处理单元与主存之间代价高昂的数据移动。PuD 架构的常用做法是利用批量按位计算（例如 AND、OR、NOT）。已有工作在商用现货（COTS）DRAM 芯片上实验演示了三输入 MAJ（即 MAJ3）以及双输入 AND 与 OR 运算。然而，这些在 COTS DRAM 芯片上的演示并未提供功能完备的运算集合（例如 NAND，或 AND 与 NOT 的组合）。

我们实验表明，COTS DRAM 芯片能够完成：1）功能完备的布尔运算——NOT、NAND 与 NOR；2）多输入（即超过两个输入）的 AND 与 OR 运算。我们对 256 片现货现代 DDR4 DRAM 芯片中的新型批量按位运算做了广泛刻画。我们采用"成功率"（即正确执行的按位运算所占比例）这一指标评估其可靠性。在我们 19 项新观察中，突出四项主要结果。第一，我们能在 COTS DRAM 芯片上执行 NOT 运算，平均成功率达 98.37%。第二，我们能在 COTS DRAM 芯片上执行最多 16 输入的 NAND、NOR、AND 与 OR 运算，且可靠性很高（例如 16 输入 NAND、NOR、AND、OR 的平均成功率分别为 94.94%、95.87%、94.94% 与 95.85%）。第三，数据模式对 NAND、NOR、AND、OR 运算仅有轻微影响：与全 logic-1/logic-0 模式相比，使用随机数据模式执行上述运算的成功率分别下降 1.39%、1.97%、1.43% 与 1.98%。第四，NOT、NAND、NOR、AND、OR 运算对温度变化高度耐受：当温度从 50°C 升至 95°C 时，所有被测运算的成功率波动最多仅 1.66%。我们认为这些实证结果展示了将 DRAM 用作计算基底的可观潜力。

## 英文关键词

DRAM; Processing-using-DRAM; Processing-using-Memory; Real Chip Characterization

## 中文关键词

DRAM；利用 DRAM 处理；利用内存处理；真实芯片刻画

[返回 Session 2C](index.md) · [HPCA 2024 主页](../index.md)
