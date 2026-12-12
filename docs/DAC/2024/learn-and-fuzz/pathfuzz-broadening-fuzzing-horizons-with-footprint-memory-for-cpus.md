---
title: "PathFuzz: Broadening Fuzzing Horizons with Footprint Memory for CPUs"
description: "DAC 2024 · Learn and Fuzz! · PathFuzz：借助足迹内存拓展面向 CPU 的模糊测试视野"
tags:
  - "DAC2024"
  - "Fuzzing"
  - "Hardware Verification"
  - "Test Generation"
---

# PathFuzz: Broadening Fuzzing Horizons with Footprint Memory for CPUs

**中文标题：** PathFuzz：借助足迹内存拓展面向 CPU 的模糊测试视野

**所属 Session：** [Learn and Fuzz!](index.md) · [DAC 2024](../index.md)

**作者：** Yinan Xu, Sa Wang, Dan Tang, Ninghui Sun, Yungang Bao

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a68；[DOI](https://doi.org/10.1145/3649329.3655911)

## 英文摘要

Coverage metrics have been widely adopted to quantify the completeness of hardware verification. Recently, coverage-guided fuzzing has emerged as a popular method for automatically creating test inputs toward higher verification coverage reach. However, we observe that its effectiveness on CPUs is hindered by limited sources of seed corpus and efficiency of mutations. To broaden the fuzzing horizons, this paper proposes the PathFuzz framework incorporating an efficient input format for fuzzing CPUs, the footprint memory, with seed corpus from real-world large-scale programs. Experiments demonstrate that using PathFuzz reaches over 95% verification coverage with four long-standing bugs newly identified in two well-known open-source CPU designs.

## 中文摘要

覆盖率指标已被广泛用于量化硬件验证的完备性。近来，覆盖率引导的模糊测试已成为一种流行方法，可自动生成测试输入以提升验证覆盖率达到的范围。然而，我们观察到其在 CPU 上的有效性受到种子语料来源有限与变异效率不高的制约。为拓展模糊测试的视野，本文提出 PathFuzz 框架，它采用一种用于 CPU 模糊测试的高效输入格式——足迹内存（footprint memory），并配以来自真实大规模程序的种子语料。实验表明，使用 PathFuzz 可达到超过 95% 的验证覆盖率，并在两款知名开源 CPU 设计中新识别出四个长期存在的缺陷。

## 英文关键词

Fuzzing ; Hardware Verification ; Test Generation ; Footprint Memory ; Coverage Metric

## 中文关键词

模糊测试；硬件验证；测试生成；足迹内存；覆盖率指标

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
