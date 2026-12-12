---
title: "Versatile Datapath Soft Error Detection on the Cheap for HPC Applications"
description: "SC 2024 · Performance Analysis · 面向 HPC 应用的低成本多功能数据通路软错误检测"
tags:
  - "SC2024"
  - "Fault-Tolerance, Reliability, Maintainability, and Adaptability"
  - "Middleware and System Software"
  - "Performance Evaluation and/or Optimization Tools"
---

# Versatile Datapath Soft Error Detection on the Cheap for HPC Applications

**中文标题：** 面向 HPC 应用的低成本多功能数据通路软错误检测

**所属 Session：** [Performance Analysis](index.md) · [SC 2024](../index.md)

**作者：** Yafan Huang, Sheng Di, Zhaorui Zhang, Xiaoyi Lu, Guanpeng Li

**来源：** SC 2024，pp. 870–884；[DOI](https://doi.org/10.1109/SC41406.2024.00061)

## 英文摘要

With the ongoing reduction in technology sizes and voltage levels, modern microprocessors are increasingly susceptible to soft errors, corrupting datapath units during program execution. While these error types have received considerable attention recently, existing solutions either confine themselves to limited scopes or incur massive overheads in performance and power consumption, hindering practical usage. In this work, we propose CONDA, a novel error detection technique based on code transformation and static program analysis, achieving versatile datapath protection at low cost. At compile time, CONDA analyzes program characteristics and transforms the original program code without complicating its control-flow and memory access patterns. At runtime, CONDA detects datapath errors with low overhead and latency. The evaluation of 38 benchmarks and a parallel HPC simulation reveals that CONDA only incurs 57.79% runtime overhead, which is 41.84% faster than existing state-ofthe-art, with the same level of error detection effectiveness and low detection latency.

## 中文摘要

随着工艺尺寸和电压水平的持续降低，现代微处理器在程序执行期间越来越容易受到软错误的影响，导致数据通路单元被破坏。尽管这类错误近年来受到了相当多的关注，但现有解决方案要么局限于有限的范围，要么在性能和功耗上带来巨大开销，从而阻碍了实际应用。在本工作中，我们提出 CONDA，一种基于代码变换和静态程序分析的新颖错误检测技术，以低成本实现多功能的数据通路保护。在编译期，CONDA 分析程序特征并变换原始程序代码，而不使其控制流与内存访问模式复杂化。在运行期，CONDA 以低开销和低延迟检测数据通路错误。对 38 个基准程序和一项并行 HPC 仿真的评估表明，CONDA 仅带来 57.79% 的运行时开销，在相同的错误检测有效性和低检测延迟下，比现有最先进方法快 41.84%。

## 英文关键词

Reliability, Soft Errors, Datapath Protection, Code Transformation, Compiler, High-Performance Computing (HPC)

## 中文关键词

可靠性；软错误；数据通路保护；代码变换；编译器；高性能计算（HPC）

[返回 Performance Analysis](index.md) · [SC 2024 主页](../index.md)
