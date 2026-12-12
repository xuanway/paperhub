---
title: "AutoCheck: Automatically Identifying Variables for Checkpointing by Data Dependency Analysis"
description: "SC 2024 · Scaling and Checkpointing · AutoCheck：通过数据依赖分析自动识别用于检查点的变量"
tags:
  - "SC2024"
  - "Cloud Computing"
  - "Fault-Tolerance, Reliability, Maintainability, and Adaptability"
  - "Heterogeneous Computing"
---

# AutoCheck: Automatically Identifying Variables for Checkpointing by Data Dependency Analysis

**中文标题：** AutoCheck：通过数据依赖分析自动识别用于检查点的变量

**所属 Session：** [Scaling and Checkpointing](index.md) · [SC 2024](../index.md)

**作者：** Xiang Fu, Weiping Zhang, Shiman Meng, Xin Huang, Wubiao Xu, Luanzheng Guo, Kento Sato GRAPH ALGORITHMS AND COMPUTATION ON GRAPHS

**来源：** SC 2024，pp. 1585–1600；[DOI](https://doi.org/10.1109/SC41406.2024.00105)

## 英文摘要

Checkpoint/Restart (C/R) has been widely deployed in numerous HPC systems, Clouds, and industrial data centers, which are typically operated by system engineers. Nevertheless, there is no existing approach that helps system engineers without domain expertise, and domain scientists without system fault tolerance knowledge identify those critical variables accounted for correct application execution restoration in a failure for C/R. To address this problem, we propose an analytical model and a tool (AutoCheck) that can automatically identify critical variables to checkpoint for C/R. AutoCheck relies on first, analytically tracking and optimizing data dependency between variables and other application execution state, and second, a set of heuristics that identify critical variables for checkpointing from the refined data dependency graph (DDG). AutoCheck allows programmers to pinpoint critical variables to checkpoint quickly within a few minutes. We evaluate AutoCheck on 14 representative HPC benchmarks, demonstrating that AutoCheck can efficiently identify correct critical variables to checkpoint.

## 中文摘要

检查点/重启（C/R）已在众多 HPC 系统、云和工业数据中心中广泛部署，这些系统通常由系统工程师运维。然而，目前还没有任何方法能够帮助缺乏领域知识的系统工程师，以及缺乏系统容错知识的领域科学家，识别出在发生故障后为正确恢复应用执行而必须检查点的那些关键变量。为解决这一问题，我们提出了一个分析模型和一个工具（AutoCheck），可自动识别用于 C/R 检查点的关键变量。AutoCheck 首先依赖于以解析方式跟踪并优化变量与其他应用执行状态之间的数据依赖关系，其次依赖一组启发式规则，从精化后的数据依赖图（DDG）中识别出用于检查点的关键变量。AutoCheck 使程序员能够在几分钟内快速定位需要检查点的关键变量。我们在 14 个具有代表性的 HPC 基准上评估了 AutoCheck，结果表明 AutoCheck 能够高效地识别出正确的关键检查点变量。

## 英文关键词

Checkpoint/Restart, Fault tolerance, Data dependency analysis, LLVM-Trace

## 中文关键词

检查点/重启；容错；数据依赖分析；LLVM-Trace

[返回 Scaling and Checkpointing](index.md) · [SC 2024 主页](../index.md)
